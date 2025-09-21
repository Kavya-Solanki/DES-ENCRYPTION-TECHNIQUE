function encryptText() {
  let text = document.getElementById("inputText").value;
  let key = document.getElementById("secretKey").value;

  if (!text || !key) {
    alert("Please enter text and secret key!");
    return;
  }

  let encrypted = CryptoJS.DES.encrypt(text, key).toString();
  document.getElementById("cipherText").value = encrypted;
}

function decryptText() {
  let cipher = document.getElementById("cipherText").value;
  let key = document.getElementById("secretKey").value;

  if (!cipher || !key) {
    alert("Please enter cipher text and secret key!");
    return;
  }

  let bytes = CryptoJS.DES.decrypt(cipher, key);
  let originalText = bytes.toString(CryptoJS.enc.Utf8);

  document.getElementById("outputText").value = originalText || "Invalid key/cipher!";
}