// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitAIAppJobRequest extends $dara.Model {
  /**
   * @remarks
   * The template ID.
   * 
   * @example
   * ****20b48fb04483915d4f2cd8ac****
   */
  appId?: string;
  /**
   * @remarks
   * The application version.
   * 
   * @example
   * 6414082205852633601002
   */
  appVersion?: string;
  /**
   * @remarks
   * Ensures the idempotence of the request. You can generate a parameter value on your client to ensure that the value is unique across different requests. The ClientToken parameter supports only ASCII characters and can be up to 64 characters in length.
   * 
   * @example
   * ******20b48fb04***
   */
  clientToken?: string;
  /**
   * @remarks
   * The task input.
   * 
   * @example
   * {
   *   "InputPrompt": "xxxx"
   * }
   */
  inputs?: string;
  /**
   * @remarks
   * The custom fields.
   * 
   * @example
   * {\"Key\":\"Value\"}
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      appId: 'AppId',
      appVersion: 'AppVersion',
      clientToken: 'ClientToken',
      inputs: 'Inputs',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appId: 'string',
      appVersion: 'string',
      clientToken: 'string',
      inputs: 'string',
      userData: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

