// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PutIncidentCommandRequest extends $dara.Model {
  /**
   * @remarks
   * The event command passed as a JSON string. The `command` field specifies the operation to execute. For example, `CLAIM` indicates claiming an event. Other fields depend on the selected command. When constructing an HTTP query string directly, URL-encode this value.
   * 
   * This parameter is required.
   * 
   * @example
   * {"command":"CLAIM"}
   */
  commandContent?: string;
  /**
   * @remarks
   * The session JWT of the event handling page. This value is obtained from the `sessionId` parameter in the page URL and is used to identify the calling user and the workspace.
   * 
   * @example
   * [REDACTED JWT]
   */
  session?: string;
  /**
   * @remarks
   * The operation JWT used for event handling. When executing regular event commands, use an unexpired token that is issued after logon and matches the current calling identity.
   * 
   * This parameter is required.
   * 
   * @example
   * [REDACTED JWT]
   */
  token?: string;
  /**
   * @remarks
   * The CloudMonitor workspace ID. When calling this operation from the console, pass the ID of the workspace to which the target event belongs.
   * 
   * @example
   * default-cms-1234567890123456-cn-hangzhou
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      commandContent: 'commandContent',
      session: 'session',
      token: 'token',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commandContent: 'string',
      session: 'string',
      token: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

