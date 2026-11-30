// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MultiModalGuardRequest extends $dara.Model {
  /**
   * @remarks
   * The moderation service category. Valid values:
   * 
   * - query_security_check_pro: Pro edition of AI input content security detection.
   * - response_security_check_pro: Pro edition of AI-generated content security detection.
   * - img_query_security_check: AIGC input image security detection.
   * - img_response_security_check: AIGC output image security detection.
   * - text_img_mix_guard: Multimodal (text and image) security detection.
   * - file_security_sync_check: AIGC input or output file security detection.
   * - text_file_sec_sync_check: Multimodal (text and file) real-time security detection.
   * 
   * @example
   * query_security_check_pro
   */
  service?: string;
  /**
   * @remarks
   * The parameter set required for the moderation service, in JSON string format. The input parameter for text content is content (String), the input parameter for image content is imageUrls (JSONArray), and the input parameter for file content is fileUrls (JSONArray).
   * 
   * @example
   * - Text:
   * {
   *   "content": "test"
   * }
   * 
   * - Image:
   * {
   *   "imageUrls": ["https://example.com/image.png"]
   * }
   * 
   * - File:
   * {
   *   "fileUrls": ["https://example.com/file.pdf"]
   * }
   */
  serviceParameters?: string;
  static names(): { [key: string]: string } {
    return {
      service: 'Service',
      serviceParameters: 'ServiceParameters',
    };
  }

  static types(): { [key: string]: any } {
    return {
      service: 'string',
      serviceParameters: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

