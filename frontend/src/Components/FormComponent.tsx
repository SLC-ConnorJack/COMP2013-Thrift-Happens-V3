import type { FormComponentProps } from "../types/appTypes";
import type { Fit, ClothingCategory, ClothingSize } from "../data/data";
const fits: Fit[] = ["men", "women", "kids"];
const categories: ClothingCategory[] = [
  "hoodie",
  "pants",
  "shirt",
  "shorts",
  "t-shirt",
];
const sizes: ClothingSize[] = ["XS", "S", "M", "L", "XL", "XXL"];
export default function FormComponent({
  clothesArticle,
  responseMessage,
  handleOnChange,
  handleOnSubmit,
}: FormComponentProps) {
  return (
    <div>
      <form action="" onSubmit={handleOnSubmit}>
        <label htmlFor="name">Name: </label>
        <input
          type="text"
          name="name"
          id="name"
          onChange={handleOnChange}
          value={clothesArticle.name}
          required
        />
        <br />
        <label htmlFor="">Image: </label>
        <input
          type="text"
          name="image"
          id="image"
          onChange={handleOnChange}
          value={clothesArticle.image}
          required
        />
        <br />
        <label htmlFor="fit">Fit: </label>
        <select
          name="fit"
          id="fit"
          value={clothesArticle.fit}
          onChange={handleOnChange}
          required
        >
          {fits.map((fit) => (
            <option key={fit} value={fit}>
              {fit}
            </option>
          ))}
        </select>
        <br />
        <label htmlFor="category">Category: </label>
        <select
          name="category"
          id="category"
          value={clothesArticle.category}
          onChange={handleOnChange}
          required
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <br />
        <label htmlFor="color">Color: </label>
        <input
          type="text"
          name="color"
          id="color"
          value={clothesArticle.color}
          onChange={handleOnChange}
          required
        />
        <br />
        <label htmlFor="description">Description: </label>
        <textarea
          name="description"
          id="description"
          value={clothesArticle.description}
          onChange={handleOnChange}
          required
        ></textarea>
        <label htmlFor="size">Size: </label>
        <select
          name="size"
          id="size"
          value={clothesArticle.size}
          onChange={handleOnChange}
          required
        >
          {sizes.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
        <br />
        <label htmlFor="price">Price: </label>
        <input
          type="number"
          name="price"
          id="price"
          value={clothesArticle.price}
          onChange={handleOnChange}
          step="0.5"
          min="0"
          required
        />
        <br />
        <label htmlFor="quantity">Quantity: </label>
        <input
          type="number"
          name="quantity"
          id="quantity"
          value={clothesArticle.quantity}
          onChange={handleOnChange}
          min="0"
          required
        />
        <button>Submit</button>
      </form>
      <p>{responseMessage}</p>
    </div>
  );
}
