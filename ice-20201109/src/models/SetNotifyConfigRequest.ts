// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetNotifyConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The agent ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 39f8e0bc005e4f309379701645f4****
   */
  AIAgentId?: string;
  /**
   * @remarks
   * Required when custom OSS recording is enabled. The Object Storage Service (OSS) output directory prefix for sentence-level audio recording, in the format of `oss://<bucket>/<prefix>/`. The service automatically generates the recording directory and WAV file names under this prefix. This is not the path to a specific final WAV file, nor is it an HTTPS download URL.
   * 
   * @example
   * oss://example-bucket/ai-agent-recordings/
   */
  audioOssPath?: string;
  /**
   * @remarks
   * The URL for receiving callback notifications. By default, this parameter is not specified.
   * 
   * @example
   * http://customer.com/callback
   */
  callbackUrl?: string;
  /**
   * @remarks
   * Specifies whether to enable user OSS output for sentence-level audio recording. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   * When this feature is enabled, you must also enable notifications, configure a callback URL, specify a valid OSS directory, and subscribe to the corresponding recording events.
   * 
   * @example
   * true
   */
  enableAudioRecording?: boolean;
  /**
   * @remarks
   * Specifies whether to enable or disable event callbacks.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  enableNotify?: boolean;
  /**
   * @remarks
   * The event types. If you do not specify this parameter, all event types are selected. Valid values:
   * - agent_start: The agent is ready.
   * - agent_stop: The agent is stopped.
   * - error: A task error occurs.
   * - session_start: The session is ready.
   * 
   * @example
   * agent_start,agent_stop,error
   */
  eventTypes?: string;
  /**
   * @remarks
   * The authentication token for callbacks. This token is included in the Authorization header of the callback request. By default, this parameter is not specified.
   * 
   * @example
   * eyJhcHBpZCI6ICIxMjM0MTIzNxxxxx
   */
  token?: string;
  static names(): { [key: string]: string } {
    return {
      AIAgentId: 'AIAgentId',
      audioOssPath: 'AudioOssPath',
      callbackUrl: 'CallbackUrl',
      enableAudioRecording: 'EnableAudioRecording',
      enableNotify: 'EnableNotify',
      eventTypes: 'EventTypes',
      token: 'Token',
    };
  }

  static types(): { [key: string]: any } {
    return {
      AIAgentId: 'string',
      audioOssPath: 'string',
      callbackUrl: 'string',
      enableAudioRecording: 'boolean',
      enableNotify: 'boolean',
      eventTypes: 'string',
      token: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

