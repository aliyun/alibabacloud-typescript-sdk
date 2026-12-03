// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyTTSConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The custom voice ID.
   * 
   * @example
   * dc458bba-5a25-4cbc-b5c2
   */
  aliCustomizedVoice?: string;
  /**
   * @remarks
   * The AppKey for the third-party voice configuration.
   * 
   * @example
   * 5b358afc
   */
  appKey?: string;
  /**
   * @remarks
   * The background music name.
   * 
   * @example
   * llgisdrn.wav
   */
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
   * @remarks
   * The TTS extended parameters.
   * 
   * @example
   * {"thirdVoiceConfigUuid":"4805535c5dda69d482a6134a831dbc38"}
   */
  extParams?: string;
  /**
   * @remarks
   * The scenario ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 8a9bdaa895a748528a15b50c281e6474
   */
  instanceId?: string;
  /**
   * @remarks
   * The type used to invoke the TTS service.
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
   * 50
   */
  pitchRate?: string;
  /**
   * @remarks
   * The speech rate.
   * 
   * @example
   * 50
   */
  speechRate?: string;
  /**
   * @remarks
   * The TTS correction dictionary.
   * 
   * @example
   * [{"pronunciation":"Huanqian","word":"repay money"}]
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
  volume?: string;
  static names(): { [key: string]: string } {
    return {
      aliCustomizedVoice: 'AliCustomizedVoice',
      appKey: 'AppKey',
      backgroundMusicName: 'BackgroundMusicName',
      engine: 'Engine',
      engineXunfei: 'EngineXunfei',
      extParams: 'ExtParams',
      instanceId: 'InstanceId',
      nlsServiceType: 'NlsServiceType',
      pitchRate: 'PitchRate',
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
      instanceId: 'string',
      nlsServiceType: 'string',
      pitchRate: 'string',
      speechRate: 'string',
      ttsOverrides: 'string',
      ttsOverridesUuid: 'string',
      voice: 'string',
      volume: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

