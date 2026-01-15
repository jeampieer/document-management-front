import { Image } from "antd";
import React from "react";

interface ImageModalProps {
	src: string;
	path?: string;
}

export const ImageModal = ({ src, path = "" }: ImageModalProps) => {
	return (
		<Image
			src={`${path}${src}`}
			width={32}
			height={32}
			preview={{ mask: <div>Foto</div> }}
		/>
	);
};
