// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetYaoChiAgentRequest extends $dara.Model {
  /**
   * @remarks
   * The additional information, which is a JSON string. This parameter is optional.
   * 
   * @example
   * {}
   */
  extraInfo?: string;
  /**
   * @remarks
   * The paths of multimodal resources, such as OSS paths. This parameter is optional and required for multimodal interaction. Separate multiple paths with commas.
   * 
   * @example
   * ["yaochi-agent/112xxxxx/2026-06-06/9273yyyyy/iwzzzzz.png"]
   */
  imageKeys?: string;
  /**
   * @remarks
   * The natural language description of the query.
   * 
   * This parameter is required.
   * 
   * @example
   * Are there any issues or abnormalities with my instance rm-xxx?
   */
  query?: string;
  /**
   * @remarks
   * The session ID, which is a UUID string. This parameter is optional. If this parameter is not specified, a new session is created. To maintain context in a conversation, keep the same session ID.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-xxxxxxxxxxxx
   */
  sessionId?: string;
  /**
   * @remarks
   * The source cloud service. This parameter is optional. It specifies the cloud service to which the Q&A belongs. If this parameter is not specified, the default value is yaochi.
   * 
   * @example
   * yaochi
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      extraInfo: 'ExtraInfo',
      imageKeys: 'ImageKeys',
      query: 'Query',
      sessionId: 'SessionId',
      source: 'Source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extraInfo: 'string',
      imageKeys: 'string',
      query: 'string',
      sessionId: 'string',
      source: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

