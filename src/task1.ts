interface CalculateParams {
  price: number;
  discount?: number;
  isInstallment?: boolean;
  months?: number;
}

const totalPrice = ({
  price,
  discount = 0,
  isInstallment = false,
  months,
}: CalculateParams): number => {
  const rawPrice = price * (1 - discount / 100);

  if (discount < 0 || discount > 100) {
    throw new Error("Скидка должна быть от 0 до 100%");
  }

  if (isInstallment) {
    if (!months || months < 1) {
      throw new Error("Укажите количество месяцев >= 1 для рассрочки");
    }
    return rawPrice / months;
  }

  return rawPrice;
};

const price = totalPrice({
  price: 100000,
  discount: 25,
  isInstallment: true,
  months: 12,
});
console.log(price);

// ========= Вариант, в котором нельзя писать months, если isInstalment: false

// interface BaseParams {
//   price: number;
//   discount?: number;
// }

// type CalculateParams =
//   | (BaseParams & { isInstallment: false; months?: never })
//   | (BaseParams & { isInstallment: true; months: number });

// const totalPrice = ({
//   price,
//   discount = 0,
//   isInstallment = false,
//   months,
// }: CalculateParams): number | void => {
//   const isMonthsCorrect = typeof months === "number" && months > 0;
//   const rawPrice = price * (1 - discount / 100);

//   if (discount < 0 || discount > 100) {
//     throw new Error("Скидка должна быть от 0 до 100%");
//   }

//   if (isInstallment) {
//     if (!isMonthsCorrect) {
//       throw new Error("Укажите количество месяцев >= 1 для рассрочки");
//     }
//     return rawPrice / months;
//   }

//   return rawPrice;
// };
