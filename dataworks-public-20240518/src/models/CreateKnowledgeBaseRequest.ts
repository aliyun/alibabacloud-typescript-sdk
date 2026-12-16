// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateKnowledgeBaseRequest extends $dara.Model {
  /**
   * @remarks
   * The idempotency token for the creation request. This parameter is optional. The maximum length is 64 characters, and it cannot be a blank string. Use the same value when the same caller retries the same creation request in the same region. If the same value is used but the request content is different, a conflict is returned. If you omit this parameter, duplicate requests are not guaranteed to create only one knowledge base.
   * 
   * @example
   * kb-create-sales-001
   */
  clientToken?: string;
  /**
   * @remarks
   * The description of the knowledge base. This parameter is optional. The server limits the length to a maximum of 1024 characters.
   * 
   * @example
   * Sales metrics and business policy knowledge
   */
  description?: string;
  /**
   * @remarks
   * The name of the knowledge base. This parameter cannot be empty. The server limits the length to a maximum of 128 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * Sales knowledge base
   */
  name?: string;
  /**
   * @remarks
   * The type of the knowledge base. Valid values: PERSONAL: personal knowledge base. ENTERPRISE: enterprise knowledge base. If you omit this parameter, the default value is PERSONAL. Creating an enterprise knowledge base requires the corresponding enterprise knowledge base capabilities.
   * 
   * @example
   * PERSONAL
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      description: 'Description',
      name: 'Name',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      description: 'string',
      name: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

