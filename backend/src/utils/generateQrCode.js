import QRCode from "qrcode";
import { env } from "../config/env.js";

export const generateQrCode = (productId) =>
  QRCode.toDataURL(`${env.clientUrl}/products/${productId}`, {
    margin: 1,
    width: 280,
    color: {
      dark: "#B88A1E",
      light: "#00000000",
    },
  });

