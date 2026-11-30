// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNotifyConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The OSS output directory prefix for sentence-level audio recording, in the format of `oss://<bucket>/<prefix>/`. This field is required when custom OSS recording is enabled. The service automatically generates the recording directory and WAV file names under this prefix. This is not the path to a specific final WAV file, nor is it an HTTPS download URL.
   * 
   * @example
   * oss://example-bucket/ai-agent-recordings/
   */
  audioOssPath?: string;
  /**
   * @remarks
   * The URL used to receive callback notifications.
   * 
   * @example
   * http://customer.com/callback
   */
  callbackUrl?: string;
  /**
   * @remarks
   * Indicates whether to enable the user OSS output for sentence-level audio recording. Valid values:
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
   * Indicates whether notifications are enabled.
   * 
   * @example
   * true
   */
  enableNotify?: boolean;
  /**
   * @remarks
   * The event types. If not specified, all event types are selected. Valid values:
   * - agent_start: The agent is ready.
   * - agent_stop: The agent is stopped.
   * - error: A task error occurred.
   * 
   * @example
   * agent_start,agent_stop,error
   */
  eventTypes?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 7B117AF5-2A16-412C-B127-FA6175ED1AD0
   */
  requestId?: string;
  /**
   * @remarks
   * The authentication token for callbacks. This token is included in the Authorization header of the callback request.
   * 
   * @example
   * eyJhcHBpZCI6ICIxMjM0MTIzNxxxxx
   */
  token?: string;
  static names(): { [key: string]: string } {
    return {
      audioOssPath: 'AudioOssPath',
      callbackUrl: 'CallbackUrl',
      enableAudioRecording: 'EnableAudioRecording',
      enableNotify: 'EnableNotify',
      eventTypes: 'EventTypes',
      requestId: 'RequestId',
      token: 'Token',
    };
  }

  static types(): { [key: string]: any } {
    return {
      audioOssPath: 'string',
      callbackUrl: 'string',
      enableAudioRecording: 'boolean',
      enableNotify: 'boolean',
      eventTypes: 'string',
      requestId: 'string',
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

