export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  image: string;
  color: string;
  description: string;
  rating: number;
  reviews: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'mystic-mint',
    name: 'MYSTIC MINT',
    tagline: 'ANCIENT DARK BLEND',
    price: 12.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD33L1ZdkdhI2KGrKNjpVFsEnzTsiqss-biHrmkPehSjjCgn0_DQ9NK5mp6S-F-N6Jiuctw6Kat5zue4gcIElcYJuKNnIosLQAMe9AooHB4lhgOZhiTH5MKlN3PPQ_WnlYdG74Zo68CwHRxA-gFa3xYpOUyuipL_maDCgSTQZVSVKUdHYrClr9eL6E3pEt4v3OOZcJxfVsVIogJyW4DxEjsX-PCUPeARNpu7F-5CsdDyGsYZoZFnWU844oErodcZ1ZTDb_y-tnTAL_4',
    color: 'bg-secondary',
    description: 'A celestial marriage of single-origin 70% dark cacao and wild Moroccan peppermint, topped with an ethereal dusting of magical sugar sparkles.',
    rating: 4.5,
    reviews: 48,
  },
  {
    id: 'volcanic-salt',
    name: 'VOLCANIC SALT',
    tagline: '72% CACAO FROM FIJI',
    price: 12.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBA4zD6djiYOm9XG6rQIXIMPICM3t_DU-jZt_KQbBKjVNE_sGHNsOgA-YrG86AMeMcKfWqNm3j2FXdxXTKJKxuRrxjSDLsXHeQLx8yXyTsZUyeJup8uKiJeIucoHqaJrYKHmpxz8UEWqG5C3cZ-5h31ZSUppjXUt9pQC0NkMPnPC6EoB_XoVud-SaxCxENMNrX2eRshZB87BeVXZtcWvx5EwJ2LcuRXl904X2Q9t3iu2rl8KoLacfMvOgOxnrUv98QGENsY9q41a6za',
    color: 'bg-orange-100',
    description: 'Hand-harvested sea salt from the volcanic shores of Fiji, paired with our signature dark chocolate for an explosive flavor profile.',
    rating: 4.8,
    reviews: 32,
  },
  {
    id: 'lunar-lavender',
    name: 'LUNAR LAVENDER',
    tagline: 'CREAMY WHITE OATMILK',
    price: 12.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0-xQsm5_fvD2g84oQwAVxjGHYzeJsqeiRV3Tt19-0-hWmR5B0bQkTACSEOY8HL7kpQjjR24dYxsgGWP1E80apPVdAcpl-Q2UFdyQ4bTBRIlCr4emPckRE2Ruae1MalXWdTblQ2ZcKOQl1VXoqYn2WbDtlWh1VgC8-UgCiGbCQs3MMZhTK-zZsMz5-pS8OOW_-_Tb6Fc0UBANi_qTcqgkGkRP7Iye3AnE1NJNGXlfyesemdhxmWsPGP5xyIk9i0yFIy5jcGGn1hk5M',
    color: 'bg-blue-100',
    description: 'Infused with organic lavender buds and creamy oatmilk, this bar is a soothing journey through the night sky.',
    rating: 4.7,
    reviews: 25,
  },
  {
    id: 'solar-ginger',
    name: 'SOLAR GINGER',
    tagline: 'SPICY TROPICAL BLEND',
    price: 12.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJv1DfvHRF0W3DxONrE_LIZB9vmec8CduDsk4G8knN33jJv2GHyQjnre1V47ysSXedoSc2Y27TtK9mF8RlE6AOkfwzmvXyG95phvxtmKZM8M834ikm20_grAw7ZkNu9D04WXVs8x9v2OgNn2Kqb9vwoaz45IhR3EJCU4o0gRj9JQvrQWdBWP8bwP0vd-F0orwy8Mg5S4IlOvE-5K5vGsu2kOzdiSsBdOQ-ctUnE4TgrTGnXcE48v9NjgDQA7Df1UekBJwbVo5x-y0q',
    color: 'bg-yellow-100',
    description: 'A bright and spicy blend of tropical ginger and sun-ripened cacao, designed to energize your spirit.',
    rating: 4.6,
    reviews: 19,
  },
  {
    id: 'starlight-berry',
    name: 'STARLIGHT BERRY',
    tagline: 'WILD FOREST FRUITS',
    price: 12.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC63QYE0PUpqzZa5_aNDyxyCm2doCGKaGGbf5s6VDGvApwBnmEn9jhgdIbMMluLncILCd_DEIVKkkAug7dlZF4qWQHJP5grOT6c8zbCGtd3EQgT4lEY3SZepckY4qtKztx7J99Tlop-AaHrcVpg3liv2vJq7jUVyZEIndGa1NoC4aWui_z4YzoQ_tnXznF7JeI9L4P_6CJsCqnPCMFDDa34bW8bri8IBhSaW-B67Zn4-jddXNc_8ebRigKTW1Cidg1n3VurQOMlTPUs',
    color: 'bg-pink-100',
    description: 'Bursting with the essence of wild forest berries, this bar is a sweet and tangy celebration of the cosmos.',
    rating: 4.9,
    reviews: 54,
  },
];
