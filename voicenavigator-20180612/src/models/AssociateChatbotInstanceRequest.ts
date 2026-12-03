// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AssociateChatbotInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the chatbot.
   * 
   * @example
   * chatbot-720edd02b66a
   */
  chatbotInstanceId?: string;
  /**
   * @remarks
   * The name of the chatbot.
   * 
   * @example
   * Customer service chatbot
   */
  chatbotName?: string;
  /**
   * @remarks
   * The navigation instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * af81a389-91f0-4157-8d82-720edd02b66a
   */
  instanceId?: string;
  /**
   * @remarks
   * The natural language understanding (NLU) service parameters, represented as a JSON object string. The specific content varies based on the service type used.
   * 
   * @example
   * {"isCCCAgent":false,"agentId":"2983269","agentKey":"02c067813310259ba3e143c5c41a3d58","agentLlm":"true"}
   */
  nluServiceParamsJson?: string;
  /**
   * @remarks
   * The natural language understanding (NLU) service type.
   * 
   * @example
   * CCC_AUTHORIZED
   */
  nluServiceType?: string;
  /**
   * @remarks
   * The integration source of the associated instance. Set the value to CCC when integrating with Cloud Call Center.
   * 
   * @example
   * CCC
   */
  unionSource?: string;
  static names(): { [key: string]: string } {
    return {
      chatbotInstanceId: 'ChatbotInstanceId',
      chatbotName: 'ChatbotName',
      instanceId: 'InstanceId',
      nluServiceParamsJson: 'NluServiceParamsJson',
      nluServiceType: 'NluServiceType',
      unionSource: 'UnionSource',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chatbotInstanceId: 'string',
      chatbotName: 'string',
      instanceId: 'string',
      nluServiceParamsJson: 'string',
      nluServiceType: 'string',
      unionSource: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

