// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ImageTranslationPlusAsyncRequest extends $dara.Model {
  /**
   * @remarks
   * The business order ID of the caller. This ID is recorded when the task is accepted and returned as is when you query the asynchronous task results.
   * 
   * @example
   * order-20260928-001
   */
  bizId?: string;
  /**
   * @remarks
   * The custom translation style prompt, which includes the translation domain, tone, expression style, and terminology preferences. This parameter is optional. The prompt must be in English and contain no more than 200 words.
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
   * glossary_1
   */
  glossary?: string;
  /**
   * @remarks
   * • Image URL: The URL must be publicly accessible.   
   * • Format: PNG, JPEG, JPG, BMP, or WebP.   
   * • Pixels: The aspect ratio must be less than or equal to 10, and the length of a single side must be between 15 pixels and 8,000 pixels.   
   * • File size: The original file size must be less than or equal to 10 MB.
   * 
   * This parameter is required.
   * 
   * @example
   * https://example.com/image.jpg
   */
  imageUrl?: string;
  /**
   * @remarks
   * Specifies whether to translate the text on the subject of the image. Default value: false. If you set this parameter to false, subject information such as the product name is protected from being translated.
   * 
   * @example
   * false
   */
  includingProductArea?: boolean;
  /**
   * @remarks
   * The source language code. Automatic detection is supported when this parameter is set to auto. For supported language pairs, see the sections below.
   * 
   * This parameter is required.
   * 
   * @example
   * zh
   */
  sourceLanguage?: string;
  /**
   * @remarks
   * The target language code. For supported language pairs, see the section below.
   * 
   * This parameter is required.
   * 
   * @example
   * en
   */
  targetLanguage?: string;
  /**
   * @remarks
   * Specifies whether to translate the brand names in the image. Default value: false, which indicates that brand names are not translated.
   * 
   * @example
   * false
   */
  translatingBrandInTheProduct?: boolean;
  /**
   * @remarks
   * Specifies whether to return layout information such as the position, font, and color of the text. If you set this parameter to true, layer information is returned, and you can connect to an image editor for secondary editing. Default value: false. If you set this parameter to true, the response additionally returns the editor protocol Data.GenFiles, which includes the source image SrcImage, editor details EditInfo, and translation results ResultList. For complete fields, refer to the image translation editor protocol.
   * 
   * @example
   * true
   */
  useImageEditor?: boolean;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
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
      bizId: 'string',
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

