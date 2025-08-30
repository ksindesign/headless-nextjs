import { Cover } from "components/Cover";
import { Heading } from "components/Heading";
import { Paragraph } from "components/Paragraph";
import { theme } from "@/../theme";
import { CallToActionButton } from "components/CallToActionButton/CallToActionButton";
import { Columns } from "components/Columns";
import { Column } from "components/Column";
import { PropertySearch } from "components/PropertySearch";
import Image from "next/image";
import { FormspreeForm } from "components/FormspreeForm";
import { PropertyFeatures } from "components/PropertyFeatures";
import { Gallery } from "components/Gallery";
import { TickItem } from "components/TickItem/";
import { Spacer } from "components/Spacer";

export const BlockRenderer = ({ blocks }) => {
  return blocks.map((block) => {
    switch (block.name) {
      case "acf/tickitem": {
        return (
          <TickItem key={block.id}>
            <BlockRenderer blocks={block.innerBlocks} />
          </TickItem>
        );
      }

      case "acf/propertyfeatures": {
        return (
          <PropertyFeatures
            key={block.id}
            price={block.attributes.price}
            bedrooms={block.attributes.bedrooms}
            bathrooms={block.attributes.bathrooms}
            hasParking={block.attributes.hasParking}
            petFriendly={block.attributes.petFriendly}
          />
        );
      }

      case "acf/formspreeform": {
        return (
          <FormspreeForm
            key={block.id}
            formId={block.attributes.data.form_id}
          />
        );
      }

      case "core/gallery": {
        return (
          <Gallery
            key={block.id}
            columns={block.attributes.columns || 3} // 3 is the default
            cropImages={block.attributes.imageCrop}
            items={block.innerBlocks}
          />
        );
      }

      case "core/post-title":
      case "core/heading": {
        return (
          <Heading
            key={block.id}
            level={block.attributes.level}
            textAlign={block.attributes?.textAlign}
            content={block.attributes.content}
          />
        );
      }

      case "core/paragraph": {
        return (
          <Paragraph
            key={block.id}
            content={block.attributes?.content}
            textAlign={block.attributes?.textAlign}
            textColor={
              theme[block.attributes?.textColor] ||
              block.attributes.style?.color?.text
            }
          >
            <BlockRenderer blocks={block.innerBlocks} />
          </Paragraph>
        );
      }

      case "core/columns": {
        return (
          <Columns
            key={block.id}
            isStackedOnMobile={block.attributes.isStackedOnMobile}
            textColor={
              theme[block.attributes?.textColor] ||
              block.attributes.style?.color?.text
            }
            backgroundColor={
              theme[block.attributes?.backgroundColor] ||
              block.attributes.style?.color?.background
            }
          >
            <BlockRenderer blocks={block.innerBlocks} />
          </Columns>
        );
      }

      case "core/column": {
        return (
          <Column
            key={block.id}
            width={block.attributes?.width}
            textColor={
              theme[block.attributes?.textColor] ||
              block.attributes?.style?.color?.text
            }
            backgroundColor={
              theme[block.attributes?.backgroundColor] ||
              block.attributes?.style?.color?.background
            }
          >
            <BlockRenderer blocks={block.innerBlocks} />
          </Column>
        );
      }

      case "acf/ctabutton": {
        return (
          <CallToActionButton
            key={block.id}
            buttonLabel={block.attributes.data.label}
            destination={block.attributes.data.destination}
            align={block.attributes.data.align}
          />
        );
      }

      case "acf/propertysearch": {
        return <PropertySearch />;
      }

      case "core/cover": {
        return (
          <Cover key={block.id} background={block.attributes.url}>
            <BlockRenderer blocks={block.innerBlocks} />
          </Cover>
        );
      }

      case "core/block":
      case "core/group": {
        return <BlockRenderer key={block.id} blocks={block.innerBlocks} />;
      }

      case "core/image": {
        return (
          <Image
            key={block.id}
            src={block.attributes.url}
            alt={block.attributes?.alt || ""}
            width={block.attributes?.width}
            height={block.attributes?.height}
          />
        );
      }

      case "core/spacer": {
        // return <Spacer key={block.id} height={block.attributes.height} />;
        return (
          <Spacer key={block.id} height={block.attributes?.height}></Spacer>
        );
      }

      default:
        console.log("UNKNOWN:", block);
        return null;
    }
  });
};
