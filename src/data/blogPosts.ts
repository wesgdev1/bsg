export const blogPosts = [
  {
    id: "beneficios-verificar-cuenta-paypal",
    title: "Cómo vincular y confirmar tu tarjeta en PayPal desde Venezuela",
    excerpt:
      "Conoce los beneficios de confirmar tu tarjeta, dónde agregarla en PayPal y qué revisar antes de solicitar una tarjeta virtual.",
    sections: [
      [
        "¿Qué beneficio tiene confirmar una tarjeta?",
        "La confirmación permite a PayPal comprobar que tienes acceso a la tarjeta. Cuando PayPal solicita este paso, completarlo es necesario para poder usarla. La verificación de identidad es un trámite distinto y pueden seguir aplicándose límites a tu cuenta.",
      ],
      [
        "Antes de solicitar tu tarjeta virtual",
        "Confirma con el proveedor que la tarjeta esté a tu nombre, que puedas consultar sus movimientos y que admita el cargo de confirmación. Si pagas en bolívares desde Venezuela, consulta el total en bolívares antes de hacer el Pago Móvil.",
      ],
      [
        "Agrega tu tarjeta a la Cartera",
        "Inicia sesión directamente en PayPal y abre la Cartera. Elige la opción para asociar una tarjeta. Introduce sus datos y la dirección de facturación registrada con el emisor. Revisa la información antes de guardar.",
      ],
      [
        "¿Cómo saber si te falta confirmar la tarjeta?",
        "Selecciona la tarjeta en tu Cartera. Si aparece la opción de confirmación, revisa el cargo que indica PayPal. El código de cuatro dígitos puede tardar de dos a tres días hábiles en aparecer en los movimientos de la tarjeta. Introdúcelo únicamente en PayPal. Si la opción no aparece, PayPal indica que no hace falta este paso.",
      ],
    ],
  },
];

export type BlogPost = (typeof blogPosts)[number];
export function getAllBlogPosts() {
  return blogPosts;
}
export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.id === slug);
}
