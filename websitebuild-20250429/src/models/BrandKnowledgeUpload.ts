// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeUpload extends $dara.Model {
  /**
   * @remarks
   * The knowledge base document ID.
   * 
   * @example
   * bkd_example001
   */
  documentId?: string;
  /**
   * @remarks
   * The expiration time of the temporary URL, in UNIX milliseconds.
   * 
   * @example
   * 1795659000000
   */
  expiresAt?: number;
  /**
   * @remarks
   * The fields to be submitted as-is during form upload.
   * 
   * @example
   * {"key":"example/document.pdf"}
   */
  formFields?: { [key: string]: string };
  /**
   * @remarks
   * The HTTP request headers included in the upload request.
   * 
   * @example
   * {"Content-Type":"application/pdf"}
   */
  headers?: { [key: string]: string };
  /**
   * @remarks
   * The HTTP method used for uploading original documents.
   * 
   * @example
   * POST
   */
  method?: string;
  /**
   * @remarks
   * The temporary destination URL for uploading original documents.
   * 
   * @example
   * https://example.com/upload
   */
  uploadUrl?: string;
  static names(): { [key: string]: string } {
    return {
      documentId: 'DocumentId',
      expiresAt: 'ExpiresAt',
      formFields: 'FormFields',
      headers: 'Headers',
      method: 'Method',
      uploadUrl: 'UploadUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      documentId: 'string',
      expiresAt: 'number',
      formFields: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      headers: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      method: 'string',
      uploadUrl: 'string',
    };
  }

  validate() {
    if(this.formFields) {
      $dara.Model.validateMap(this.formFields);
    }
    if(this.headers) {
      $dara.Model.validateMap(this.headers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

