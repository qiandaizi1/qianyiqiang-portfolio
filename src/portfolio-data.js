const groups = [
  {
    id: "interior",
    label: "室内",
    summary: "室内空间表现",
    prefix: "室内作品",
    folder: "interior",
    extension: "png",
    count: 10,
  },
  {
    id: "outdoor",
    label: "室外",
    summary: "室外场景表现",
    prefix: "室外作品",
    folder: "outdoor",
    extension: "png",
    count: 5,
  },
  {
    id: "architecture",
    label: "建筑",
    summary: "建筑空间与造型",
    prefix: "建筑作品",
    folder: "architecture",
    extension: "png",
    count: 5,
  },
  {
    id: "product",
    label: "产品",
    summary: "产品视觉与细节",
    prefix: "产品作品",
    folder: "product",
    extension: "png",
    count: 10,
  },
  {
    id: "machinery",
    label: "机械",
    summary: "机械与工业造型",
    prefix: "机械作品",
    folder: "machinery",
    extension: "png",
    count: 10,
  },
  {
    id: "portrait",
    label: "个人写真",
    summary: "个人形象照片",
    prefix: "个人写真",
    folder: "portrait",
    extension: "jpg",
    count: 10,
  },
];

export const categories = [
  {
    id: "all",
    label: "全部",
    summary: "全部作品",
    count: groups.reduce((total, group) => total + group.count, 0),
  },
  ...groups,
];

export const works = groups.flatMap((group) =>
  Array.from({ length: group.count }, (_, index) => {
    const number = String(index + 1).padStart(2, "0");

    return {
      id: `${group.id}-${number}`,
      category: group.id,
      categoryLabel: group.label,
      title: `${group.prefix} ${number}`,
      image: `/works/${group.folder}/${group.folder}-${number}.${group.extension}`,
    };
  }),
);

export const profile = {
  name: "钱义强",
  title: "个人作品集",
  logo: "/assets/logo.png",
  email: "qianyiqiang1314@gmail.com",
  phone: "13356621421",
  heroImage: "/works/portrait/portrait-05.jpg",
};
