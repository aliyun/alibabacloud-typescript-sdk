// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetAgentSessionConfigShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the caller request.
   * 
   * @example
   * session-config-set-001
   */
  id?: string;
  /**
   * @remarks
   * The JSON-RPC version.
   * 
   * @example
   * 2.0
   */
  jsonrpc?: string;
  /**
   * @remarks
   * The session configuration update request.
   * 
   * This parameter is required.
   */
  paramsShrink?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      jsonrpc: 'Jsonrpc',
      paramsShrink: 'Params',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      jsonrpc: 'string',
      paramsShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

