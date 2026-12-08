// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAgentSessionRequest extends $dara.Model {
  /**
   * @remarks
   * Ensures the idempotence of the request. Generate a parameter value on your client to ensure that the value is unique across different requests. The ClientToken parameter supports only ASCII characters and can be up to 64 characters in length.
   * 
   * @example
   * 7e9c1f2a-***-5a6b
   */
  clientToken?: string;
  /**
   * @remarks
   * The session title. The maximum length is 128 characters.
   * 
   * @example
   * ECS backup***Hangzhou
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

