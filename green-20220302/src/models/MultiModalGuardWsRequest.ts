// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MultiModalGuardWsRequest extends $dara.Model {
  /**
   * @remarks
   * The model type. Valid values:
   * - LLM
   * 
   * @example
   * LLM
   */
  modelType?: string;
  /**
   * @remarks
   * The protocol type. Valid values:
   * - OpenAI
   * - DashScope
   * - Anthropic
   * 
   * @example
   * DashScope
   */
  protocolType?: string;
  /**
   * @remarks
   * The moderation service category. Valid values:
   * - query_security_check_pro: Pro edition of AI input content security detection.
   * - response_security_check_pro: Pro edition of AI-generated content security detection.
   * - img_query_security_check: AIGC input image security detection.
   * - img_response_security_check: AIGC output image security detection.
   * - text_img_mix_guard: Multimodal (text and image) hybrid security detection.
   * - file_security_sync_check: AIGC input or output file security detection.
   * - text_file_sec_sync_check: Multimodal (text and file) real-time security detection.
   * 
   * @example
   * query_security_check_pro
   */
  service?: string;
  /**
   * @remarks
   * The parameter set required for the moderation service, in JSON string format. Different service types correspond to different input fields: text detection uses content (String, the text content to be detected); image detection uses imageUrls (JSONArray, the list of image URLs to be detected); and file detection uses fileUrls (JSONArray, the list of file URLs to be detected).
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
      modelType: 'ModelType',
      protocolType: 'ProtocolType',
      service: 'Service',
      serviceParameters: 'ServiceParameters',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modelType: 'string',
      protocolType: 'string',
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

