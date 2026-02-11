class CommonUtils {
  static isNumber1(number) {
    return number === 1;
  }

  static toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = () => resolve(reader.result);

      reader.onerror = (error) => reject(error);
    });
}

export default CommonUtils;
