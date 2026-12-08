// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAgentSessionRequest extends $dara.Model {
  /**
   * @remarks
   * Ensures the idempotence of the request. You can generate a parameter value on your client to ensure that the value is unique across different requests. The ClientToken parameter supports only ASCII characters and can be up to 64 characters in length.
   * 
   * @example
   * 7e9c1f2a-***-5a6b
   */
  clientToken?: string;
  /**
   * @remarks
   * The title of the session. The title can be up to 256 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * ECS file *** consultation
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

