const sorting = require("../../app");

// describe("Books names test suit", () => {
//   it("Books names should be sorted in ascending order", () => {
//     expect(
//       sorting.sortByName([
//         "Гарри Поттер",
//         "Властелин Колец",
//         "Волшебник изумрудного города",
//       ])
//     ).toEqual([
//       "Властелин Колец",
//       "Волшебник изумрудного города",
//       "Гарри Поттер",
//     ]);
//   });
// });

describe("Books names test suit", () => {
  test("Books names should be sorted in ascending order", () => {
    const input = [
      "Гарри Поттер",
      "Властелин Колец",
      "Волшебник изумрудного города",
    ];

    const expected = [
      "Властелин Колец",
      "Волшебник изумрудного города",
      "Гарри Поттер",
    ];

    const output = sorting.sortByName(input);

    expect(output).toEqual(expected);
  });
});

describe("Books names test suit", () => {
  test("should handle identical names correctly", () => {
    expected(
      sortByName([
        "Властелин Колец",
        "Волшебник изумрудного города",
        "Гарри Поттер",
      ]),
    ).toEqual([
      "Властелин Колец",
      "Волшебник изумрудного города",
      "Гарри Поттер",
      "Гарри Поттер",
    ]);
  });
});
