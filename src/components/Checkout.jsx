import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { createOrder } from "../firebase/orders";

const initialForm = {
  fullName: "",
  phone: "",
  address: "",
  city: "",
  notes: "",
};

const validate = (form) => {
  const errors = {};
  if (!form.fullName.trim()) {
    errors.fullName = "Ingresá tu nombre y apellido.";
  }
  if (!/^[0-9+\s()-]{6,20}$/.test(form.phone.trim())) {
    errors.phone = "Ingresá un teléfono válido.";
  }
  if (!form.address.trim()) {
    errors.address = "Ingresá tu dirección.";
  }
  if (!form.city.trim()) {
    errors.city = "Ingresá tu ciudad.";
  }
  return errors;
};

function Checkout() {
  const { cart, clear, totalPrice } = useCart();
  const { user } = useAuth();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [orderId, setOrderId] = useState(null);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!user || cart.length === 0) {
      return;
    }

    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!navigator.onLine) {
      setSubmitError("No hay conexión. Verificá tu internet e intentá nuevamente.");
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      const id = await createOrder({
        user,
        buyer: {
          fullName: form.fullName.trim(),
          phone: form.phone.trim(),
          address: form.address.trim(),
          city: form.city.trim(),
          notes: form.notes.trim(),
        },
        items: cart,
        total: totalPrice,
      });
      setOrderId(id);
      clear();
    } catch {
      setSubmitError("No se pudo generar la orden. Intentá nuevamente.");
    } finally {
      setSubmitting(false);
    }
  };

  if (orderId) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px", padding: "20px" }}>
        <h2>¡Compra registrada!</h2>
        <p style={{ color: "#666", margin: "15px 0" }}>Tu orden fue registrada correctamente.</p>
        <p style={{ fontWeight: "bold" }}>ID de la orden: {orderId}</p>
        <Link to="/" style={{ display: "inline-block", marginTop: "30px", color: "#0b6e99", fontSize: "1.2rem", textDecoration: "underline", fontWeight: "bold" }}>
          Volver al catálogo
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const inputStyle = { padding: "8px" };
  const errorStyle = { color: "red", fontSize: "0.9rem" };

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>Finalizar compra</h1>

      <div style={{ padding: "20px", backgroundColor: "white", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)", marginBottom: "20px" }}>
        <h2 style={{ marginBottom: "15px" }}>Resumen</h2>
        {cart.map((item) => (
          <div key={item.id} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0" }}>
            <span>{item.name} x {item.quantity}</span>
            <span>${(item.price * item.quantity).toLocaleString("es-AR")}</span>
          </div>
        ))}
        <h3 style={{ textAlign: "right", marginTop: "15px" }}>Total: ${totalPrice.toLocaleString("es-AR")}</h3>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "20px", backgroundColor: "white", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}
      >
        <h2 style={{ marginBottom: "10px" }}>Datos de entrega</h2>

        <label htmlFor="fullName">Nombre y apellido</label>
        <input id="fullName" name="fullName" value={form.fullName} onChange={handleChange} style={inputStyle} />
        {errors.fullName && <p style={errorStyle}>{errors.fullName}</p>}

        <label htmlFor="phone">Teléfono</label>
        <input id="phone" name="phone" value={form.phone} onChange={handleChange} style={inputStyle} />
        {errors.phone && <p style={errorStyle}>{errors.phone}</p>}

        <label htmlFor="address">Dirección</label>
        <input id="address" name="address" value={form.address} onChange={handleChange} style={inputStyle} />
        {errors.address && <p style={errorStyle}>{errors.address}</p>}

        <label htmlFor="city">Ciudad</label>
        <input id="city" name="city" value={form.city} onChange={handleChange} style={inputStyle} />
        {errors.city && <p style={errorStyle}>{errors.city}</p>}

        <label htmlFor="notes">Información adicional</label>
        <textarea id="notes" name="notes" value={form.notes} onChange={handleChange} style={inputStyle} />

        {submitError && <p style={errorStyle}>{submitError}</p>}

        <button
          type="submit"
          disabled={submitting}
          style={{ marginTop: "10px", padding: "10px 20px", backgroundColor: "#28a745", color: "white", border: "none", borderRadius: "5px", fontWeight: "bold", cursor: "pointer" }}
        >
          {submitting ? "Generando orden..." : "Confirmar compra"}
        </button>
      </form>
    </div>
  );
}

export default Checkout;