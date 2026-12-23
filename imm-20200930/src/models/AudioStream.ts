// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AudioStream extends $dara.Model {
  /**
   * @remarks
   * Bitrate
   * 
   * @example
   * 320087
   */
  bitrate?: number;
  /**
   * @remarks
   * ChannelLayout
   * 
   * @example
   * stereo
   */
  channelLayout?: string;
  /**
   * @remarks
   * Channels
   * 
   * @example
   * 2
   */
  channels?: number;
  /**
   * @remarks
   * CodecLongName
   * 
   * @example
   * AAC (Advanced Audio Coding)
   */
  codecLongName?: string;
  /**
   * @remarks
   * CodecName
   * 
   * @example
   * aac
   */
  codecName?: string;
  /**
   * @remarks
   * CodecTag
   * 
   * @example
   * 0x6134706d
   */
  codecTag?: string;
  /**
   * @remarks
   * CodecTagString
   * 
   * @example
   * mp4a
   */
  codecTagString?: string;
  /**
   * @remarks
   * CodecTimeBase
   * 
   * @example
   * 1/44100
   */
  codecTimeBase?: string;
  /**
   * @remarks
   * Duration
   * 
   * @example
   * 3.690667
   */
  duration?: number;
  /**
   * @remarks
   * FrameCount
   * 
   * @example
   * 173
   */
  frameCount?: number;
  /**
   * @remarks
   * Index
   * 
   * @example
   * 1
   */
  index?: number;
  /**
   * @remarks
   * Language
   * 
   * @example
   * en
   */
  language?: string;
  /**
   * @remarks
   * Lyric
   * 
   * @example
   * test
   */
  lyric?: string;
  /**
   * @remarks
   * SampleFormat
   * 
   * @example
   * fltp
   */
  sampleFormat?: string;
  /**
   * @remarks
   * SampleRate
   * 
   * @example
   * 48000
   */
  sampleRate?: number;
  /**
   * @remarks
   * StartTime
   * 
   * @example
   * 0.0235
   */
  startTime?: number;
  /**
   * @remarks
   * TimeBase
   * 
   * @example
   * 1/48000
   */
  timeBase?: string;
  static names(): { [key: string]: string } {
    return {
      bitrate: 'Bitrate',
      channelLayout: 'ChannelLayout',
      channels: 'Channels',
      codecLongName: 'CodecLongName',
      codecName: 'CodecName',
      codecTag: 'CodecTag',
      codecTagString: 'CodecTagString',
      codecTimeBase: 'CodecTimeBase',
      duration: 'Duration',
      frameCount: 'FrameCount',
      index: 'Index',
      language: 'Language',
      lyric: 'Lyric',
      sampleFormat: 'SampleFormat',
      sampleRate: 'SampleRate',
      startTime: 'StartTime',
      timeBase: 'TimeBase',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bitrate: 'number',
      channelLayout: 'string',
      channels: 'number',
      codecLongName: 'string',
      codecName: 'string',
      codecTag: 'string',
      codecTagString: 'string',
      codecTimeBase: 'string',
      duration: 'number',
      frameCount: 'number',
      index: 'number',
      language: 'string',
      lyric: 'string',
      sampleFormat: 'string',
      sampleRate: 'number',
      startTime: 'number',
      timeBase: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

