import React from "react";

import { useI18n, fmtText } from "../i18n";
import { PRODUCT_RINGS } from "./rings";

// The product's logo with its current status beside it.
export const ProductLogo = ({ product, size }) => {
	const { ui } = useI18n();
	return (
		<div className="product-logo">
			<img
				src={`${process.env.PUBLIC_URL || ""}/logos/${product.slug}.webp`}
				alt={fmtText(ui.logoAlt, { name: product.name })}
				width={size}
				height={size}
			/>
			<span>{ui.status[product.status]}</span>
		</div>
	);
};

// One of Edwin's products in a box. "main" makes the box wider,
// and "brass" makes it stand out from the others.
const ProductCard = ({ product, main, brass }) => (
	<article className={`card${main ? " card--main" : ""}${brass ? " card--brass" : ""}`}>
		<svg aria-hidden="true" viewBox="-106 -106 212 212">
			<path d={PRODUCT_RINGS[product.slug]} />
		</svg>
		<ProductLogo product={product} size="60" />
		<div className="card__text">
			<h3>{product.name}</h3>
			<p>{product.pitch}</p>
			<a href={product.url} target="_blank" rel="noreferrer">
				{product.action}
			</a>
		</div>
	</article>
);

export default ProductCard;
