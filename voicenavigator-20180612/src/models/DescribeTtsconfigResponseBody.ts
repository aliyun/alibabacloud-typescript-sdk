// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTTSConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The personalized custom voice ID.
   * 
   * @example
   * dc458bba-5a25-4cbc-b5c2
   */
  aliCustomizedVoice?: string;
  /**
   * @remarks
   * The AppKey of the third-party voice configuration.
   * 
   * @example
   * 5b358afc
   */
  appKey?: string;
  backgroundMusicName?: string;
  /**
   * @remarks
   * The TTS engine.
   * 
   * @example
   * bailian
   */
  engine?: string;
  /**
   * @remarks
   * The iFLYTEK engine parameters.
   * 
   * @example
   * {\"Voice\":\"aisjinger\"}
   */
  engineXunfei?: string;
  /**
   * @example
   * {"isVoiceStudio":"true","thirdVoiceConfigUuid":"6c876a0569c59fcbb08978c95cd895a9"}
   */
  extParams?: string;
  /**
   * @remarks
   * The TTS service invoke type.
   * 
   * @example
   * Managed
   */
  nlsServiceType?: string;
  /**
   * @remarks
   * The pitch rate.
   * 
   * @example
   * 0
   */
  pitchRate?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * F132DDBA-66C4-5BD3-BF7E-9642FE877158
   */
  requestId?: string;
  /**
   * @remarks
   * The speech rate.
   * 
   * @example
   * -150
   */
  speechRate?: number;
  /**
   * @remarks
   * The TTS correction dictionary.
   * 
   * @example
   * [{\"pronunciation\":\"huanqian\",\"word\":\"huaiqian\"}]
   */
  ttsOverrides?: string;
  /**
   * @remarks
   * The TTS correction dictionary ID.
   * 
   * @example
   * 94001ae8-72fd-4f93-84dc-e58e2b20363b
   */
  ttsOverridesUuid?: string;
  /**
   * @remarks
   * The voice.
   * 
   * @example
   * aixia
   */
  voice?: string;
  /**
   * @remarks
   * The volume.
   * 
   * @example
   * 50
   */
  volume?: number;
  static names(): { [key: string]: string } {
    return {
      aliCustomizedVoice: 'AliCustomizedVoice',
      appKey: 'AppKey',
      backgroundMusicName: 'BackgroundMusicName',
      engine: 'Engine',
      engineXunfei: 'EngineXunfei',
      extParams: 'ExtParams',
      nlsServiceType: 'NlsServiceType',
      pitchRate: 'PitchRate',
      requestId: 'RequestId',
      speechRate: 'SpeechRate',
      ttsOverrides: 'TtsOverrides',
      ttsOverridesUuid: 'TtsOverridesUuid',
      voice: 'Voice',
      volume: 'Volume',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliCustomizedVoice: 'string',
      appKey: 'string',
      backgroundMusicName: 'string',
      engine: 'string',
      engineXunfei: 'string',
      extParams: 'string',
      nlsServiceType: 'string',
      pitchRate: 'number',
      requestId: 'string',
      speechRate: 'number',
      ttsOverrides: 'string',
      ttsOverridesUuid: 'string',
      voice: 'string',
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

