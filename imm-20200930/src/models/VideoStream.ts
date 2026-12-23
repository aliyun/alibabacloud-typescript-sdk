// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VideoStream extends $dara.Model {
  /**
   * @remarks
   * AverageFrameRate
   * 
   * @example
   * 25/1
   */
  averageFrameRate?: string;
  /**
   * @remarks
   * BitDepth
   * 
   * @example
   * 8
   */
  bitDepth?: number;
  /**
   * @remarks
   * Bitrate
   * 
   * @example
   * 5407765
   */
  bitrate?: number;
  /**
   * @remarks
   * CodecLongName
   * 
   * @example
   * H.264 / AVC / MPEG-4 AVC / MPEG-4 part 10
   */
  codecLongName?: string;
  /**
   * @remarks
   * CodecName
   * 
   * @example
   * h264
   */
  codecName?: string;
  /**
   * @remarks
   * CodecTag
   * 
   * @example
   * 0x31637661
   */
  codecTag?: string;
  /**
   * @remarks
   * CodecTagString
   * 
   * @example
   * avc1
   */
  codecTagString?: string;
  /**
   * @remarks
   * CodecTimeBase
   * 
   * @example
   * 1373627/83160000
   */
  codecTimeBase?: string;
  /**
   * @remarks
   * ColorPrimaries
   * 
   * @example
   * bt709
   */
  colorPrimaries?: string;
  /**
   * @remarks
   * ColorRange
   * 
   * @example
   * tv
   */
  colorRange?: string;
  /**
   * @remarks
   * ColorSpace
   * 
   * @example
   * bt709
   */
  colorSpace?: string;
  /**
   * @remarks
   * ColorTransfer
   * 
   * @example
   * bt709
   */
  colorTransfer?: string;
  /**
   * @remarks
   * DisplayAspectRatio
   * 
   * @example
   * 16:9
   */
  displayAspectRatio?: string;
  /**
   * @remarks
   * Duration
   * 
   * @example
   * 22.88
   */
  duration?: number;
  /**
   * @remarks
   * FrameCount
   * 
   * @example
   * 572
   */
  frameCount?: number;
  /**
   * @remarks
   * FrameRate
   * 
   * @example
   * 25/1
   */
  frameRate?: string;
  /**
   * @remarks
   * HasBFrames
   * 
   * @example
   * 2
   */
  hasBFrames?: number;
  /**
   * @remarks
   * Height
   * 
   * @example
   * 720
   */
  height?: number;
  /**
   * @remarks
   * Index
   * 
   * @example
   * 0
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
   * Level
   * 
   * @example
   * 40
   */
  level?: number;
  /**
   * @remarks
   * PixelFormat
   * 
   * @example
   * yuv420p
   */
  pixelFormat?: string;
  /**
   * @remarks
   * Profile
   * 
   * @example
   * High
   */
  profile?: string;
  /**
   * @remarks
   * Rotate
   * 
   * @example
   * 90
   */
  rotate?: string;
  /**
   * @remarks
   * SampleAspectRatio
   * 
   * @example
   * 1:1
   */
  sampleAspectRatio?: string;
  /**
   * @remarks
   * StartTime
   * 
   * @example
   * 0.000000
   */
  startTime?: number;
  /**
   * @remarks
   * TimeBase
   * 
   * @example
   * 1/12800
   */
  timeBase?: string;
  /**
   * @remarks
   * Width
   * 
   * @example
   * 1280
   */
  width?: number;
  static names(): { [key: string]: string } {
    return {
      averageFrameRate: 'AverageFrameRate',
      bitDepth: 'BitDepth',
      bitrate: 'Bitrate',
      codecLongName: 'CodecLongName',
      codecName: 'CodecName',
      codecTag: 'CodecTag',
      codecTagString: 'CodecTagString',
      codecTimeBase: 'CodecTimeBase',
      colorPrimaries: 'ColorPrimaries',
      colorRange: 'ColorRange',
      colorSpace: 'ColorSpace',
      colorTransfer: 'ColorTransfer',
      displayAspectRatio: 'DisplayAspectRatio',
      duration: 'Duration',
      frameCount: 'FrameCount',
      frameRate: 'FrameRate',
      hasBFrames: 'HasBFrames',
      height: 'Height',
      index: 'Index',
      language: 'Language',
      level: 'Level',
      pixelFormat: 'PixelFormat',
      profile: 'Profile',
      rotate: 'Rotate',
      sampleAspectRatio: 'SampleAspectRatio',
      startTime: 'StartTime',
      timeBase: 'TimeBase',
      width: 'Width',
    };
  }

  static types(): { [key: string]: any } {
    return {
      averageFrameRate: 'string',
      bitDepth: 'number',
      bitrate: 'number',
      codecLongName: 'string',
      codecName: 'string',
      codecTag: 'string',
      codecTagString: 'string',
      codecTimeBase: 'string',
      colorPrimaries: 'string',
      colorRange: 'string',
      colorSpace: 'string',
      colorTransfer: 'string',
      displayAspectRatio: 'string',
      duration: 'number',
      frameCount: 'number',
      frameRate: 'string',
      hasBFrames: 'number',
      height: 'number',
      index: 'number',
      language: 'string',
      level: 'number',
      pixelFormat: 'string',
      profile: 'string',
      rotate: 'string',
      sampleAspectRatio: 'string',
      startTime: 'number',
      timeBase: 'string',
      width: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

