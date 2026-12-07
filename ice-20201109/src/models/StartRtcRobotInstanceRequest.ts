// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StartRtcRobotInstanceRequestConfig extends $dara.Model {
  /**
   * @remarks
   * The maximum silence threshold at the end of an Automatic Speech Recognition (ASR) sentence, in milliseconds. When the user stops speaking and the silence duration reaches this threshold, the speech recognition service determines that the current sentence has ended. A smaller value enables faster responses, while a larger value helps preserve pauses within a sentence. This is not the timeout for hanging up due to user unresponsiveness. The default value for standard engines is `400`. The actual behavior may vary based on the specific ASR model and sentence segmentation strategy.
   * 
   * @example
   * 400
   */
  asrMaxSilence?: number;
  /**
   * @remarks
   * Specifies whether voice interruption is allowed.
   * 
   * @example
   * true
   */
  enableVoiceInterrupt?: boolean;
  /**
   * @remarks
   * The greeting message, which is the first sentence the AI agent proactively speaks after the user joins the call.
   * 
   * @example
   * Hello, how can I help you?
   */
  greeting?: string;
  /**
   * @remarks
   * Specifies whether to enable voiceprint recognition and primary speaker identification to help distinguish the primary speaker from other speakers and reduce interference from non-primary speakers. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   * Default value: false. The effectiveness depends on the voiceprint registration status and the recognition results of the engine. This parameter does not act as an authentication switch.
   * 
   * @example
   * true
   */
  useVoiceprint?: boolean;
  /**
   * @remarks
   * The tolerance duration after a remote user leaves the call, in seconds. If the user does not reconnect within this duration, the agent instance automatically stops. This parameter can be used to tolerate brief disconnections. The default value for standard engines is `5`.
   * 
   * @example
   * 5
   */
  userOfflineTimeout?: number;
  /**
   * @remarks
   * The timeout duration for waiting for the remote user to be ready after the agent successfully joins the call, in seconds. If the user does not become ready within this duration, the instance automatically stops. The default value for standard engines is `60`. This applies only to the initial wait for the user to be ready and does not represent the maximum duration of the entire call.
   * 
   * @example
   * 60
   */
  userOnlineTimeout?: number;
  /**
   * @remarks
   * The voice ID.
   * 
   * @example
   * zhixiaoxia
   */
  voiceId?: string;
  /**
   * @remarks
   * The voiceprint profile identifier, used to locate voiceprint storage within the same account and support subsequent read or update operations. This parameter is typically used with `UseVoiceprint=true`. It is not a text-to-speech (TTS) voice ID or voiceprint vector content. There is no fixed default ID. Use a stable business identifier that does not contain sensitive plaintext information.
   * 
   * @example
   * vp-user-001
   */
  voiceprintId?: string;
  /**
   * @remarks
   * The audio volume parameter for the audio published by the agent to the RTC channel. This parameter adjusts the volume of the agent\"s voice heard by remote users. It does not control the microphone capture volume or the device system volume. The default value for the RTC transmission node is `100`, but the actual value depends on the workflow configuration. Use `100` as the recommended example value. Do not interpret `0` as the default value.
   * 
   * @example
   * 100
   */
  volume?: number;
  static names(): { [key: string]: string } {
    return {
      asrMaxSilence: 'AsrMaxSilence',
      enableVoiceInterrupt: 'EnableVoiceInterrupt',
      greeting: 'Greeting',
      useVoiceprint: 'UseVoiceprint',
      userOfflineTimeout: 'UserOfflineTimeout',
      userOnlineTimeout: 'UserOnlineTimeout',
      voiceId: 'VoiceId',
      voiceprintId: 'VoiceprintId',
      volume: 'Volume',
    };
  }

  static types(): { [key: string]: any } {
    return {
      asrMaxSilence: 'number',
      enableVoiceInterrupt: 'boolean',
      greeting: 'string',
      useVoiceprint: 'boolean',
      userOfflineTimeout: 'number',
      userOnlineTimeout: 'number',
      voiceId: 'string',
      voiceprintId: 'string',
      volume: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class StartRtcRobotInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The RTC access token, which you must generate by using the RTC AppKey.
   * 
   * This parameter is required.
   * 
   * @example
   * abc***123
   */
  authToken?: string;
  /**
   * @remarks
   * The RTC channel ID.
   * 
   * This parameter is required.
   * 
   * @example
   * testId
   */
  channelId?: string;
  /**
   * @remarks
   * The advanced call configurations. If specified, these configurations override the default configurations set when the AI agent was created. Otherwise, the default configurations are used.
   */
  config?: StartRtcRobotInstanceRequestConfig;
  /**
   * @remarks
   * The AI agent ID.
   * 
   * This parameter is required.
   * 
   * @example
   * ca28b08ad3464ebcb42e5c0f7c6d2e89
   */
  robotId?: string;
  /**
   * @remarks
   * The custom user information.
   * 
   * @example
   * {}
   */
  userData?: string;
  /**
   * @remarks
   * The ID of the AI agent in the channel.
   * 
   * This parameter is required.
   * 
   * @example
   * my-robot
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      authToken: 'AuthToken',
      channelId: 'ChannelId',
      config: 'Config',
      robotId: 'RobotId',
      userData: 'UserData',
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authToken: 'string',
      channelId: 'string',
      config: StartRtcRobotInstanceRequestConfig,
      robotId: 'string',
      userData: 'string',
      userId: 'string',
    };
  }

  validate() {
    if(this.config && typeof (this.config as any).validate === 'function') {
      (this.config as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

