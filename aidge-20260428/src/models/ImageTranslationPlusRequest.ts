// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ImageTranslationPlusRequest extends $dara.Model {
  /**
   * @remarks
   * The custom translation style prompt, which includes the translation domain, tone, expression style, and terminology preferences. The prompt must not exceed 200 words.
   * 
   * @example
   * DomainHint
   */
  domainHint?: string;
  /**
   * @remarks
   * The ID of the intervention glossary. You must create the glossary in the console and provide its ID. If this parameter is left empty, the translation results are not modified.
   * 
   * @example
   * glossary-001
   */
  glossary?: string;
  /**
   * @remarks
   * * Image URL: The image must be accessible over the Internet.   
   * * Format: PNG, JPEG, JPG, BMP, or WebP.   
   * * Pixels: The aspect ratio must be less than or equal to 10, and the length of a single side must be between 15 pixels and 8,000 pixels.   
   * * File size: The original file size must be less than or equal to 10 MB.
   * 
   * This parameter is required.
   * 
   * @example
   * https://img.alicdn.com/example.png
   */
  imageUrl?: string;
  /**
   * @remarks
   * Specifies whether to translate the text on the image subject. Default value: false. If you set this parameter to false, the subject information such as the product name is not translated.
   * 
   * @example
   * false
   */
  includingProductArea?: boolean;
  /**
   * @remarks
   * The source language code. Automatic detection is supported when this parameter is set to auto. For supported language pairs, see the following sections.
   * 
   * This parameter is required.
   * 
   * @example
   * zh
   */
  sourceLanguage?: string;
  /**
   * @remarks
   * The target language code. For supported language pairs, see the following section.
   * 
   * This parameter is required.
   * 
   * @example
   * en
   */
  targetLanguage?: string;
  /**
   * @remarks
   * Specifies whether to translate brand names in the image. Default value: false, which indicates that brand names are not translated.
   * 
   * @example
   * false
   */
  translatingBrandInTheProduct?: boolean;
  /**
   * @remarks
   * Specifies whether to return layout information such as the position, font, and color of the text.   
   * If you set this parameter to true, layer information is returned, and you can connect to an image editor for secondary editing. Default value: false.   
   * If you set this parameter to true, the response additionally returns the editor protocol Data.GenFiles, which includes the original image SrcImage, editor details EditInfo, and translation results ResultList. For complete field descriptions, see the image translation editor protocol.
   * 
   * @example
   * false
   */
  useImageEditor?: boolean;
  static names(): { [key: string]: string } {
    return {
      domainHint: 'DomainHint',
      glossary: 'Glossary',
      imageUrl: 'ImageUrl',
      includingProductArea: 'IncludingProductArea',
      sourceLanguage: 'SourceLanguage',
      targetLanguage: 'TargetLanguage',
      translatingBrandInTheProduct: 'TranslatingBrandInTheProduct',
      useImageEditor: 'UseImageEditor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainHint: 'string',
      glossary: 'string',
      imageUrl: 'string',
      includingProductArea: 'boolean',
      sourceLanguage: 'string',
      targetLanguage: 'string',
      translatingBrandInTheProduct: 'boolean',
      useImageEditor: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

