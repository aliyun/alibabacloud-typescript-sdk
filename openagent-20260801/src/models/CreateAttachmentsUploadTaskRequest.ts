// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAttachmentsUploadTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The lowercase file name extension without a leading dot. Supported image formats include jpg, jpeg, png, bmp, and webp. Supported document and compressed archive formats include md, markdown, pdf, doc, docx, dot, dotx, docm, dotm, rtf, odt, xls, xlsx, xlsm, csv, tsv, ppt, pptx, potx, pptm, potm, ppsm, zip, tar, gz, tgz, bz2, and xz. The actual supported formats are subject to the server-side limits. If the format is not allowed, HTTP 400 (InvalidParameter.FileExtensionNotAllowed) is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * md
   */
  fileExtension?: string;
  /**
   * @remarks
   * The original file name. We recommend that you include the file extension.
   * 
   * This parameter is required.
   * 
   * @example
   * report.md
   */
  sourceName?: string;
  static names(): { [key: string]: string } {
    return {
      fileExtension: 'fileExtension',
      sourceName: 'sourceName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileExtension: 'string',
      sourceName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

