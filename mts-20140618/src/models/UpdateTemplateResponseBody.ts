// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTemplateResponseBodyTemplateAudioVolume extends $dara.Model {
  /**
   * @remarks
   * The target integrated loudness.
   * - This parameter takes effect only when Method is set to dynamic.
   * - Unit: dB.
   * - Valid values: [-70,-5].
   * - Default value: -6.
   * 
   * @example
   * -6
   */
  integratedLoudnessTarget?: string;
  /**
   * @remarks
   * The volume increase relative to the input audio.
   * - This parameter takes effect only when Method is set to linear.
   * - Unit: dB.
   * - Valid values: up to 20 dB.
   * - Default value: -20 dB.
   * 
   * @example
   * -20
   */
  level?: string;
  /**
   * @remarks
   * The loudness range relative to the target volume.
   * - This parameter takes effect only when Method is set to dynamic.
   * - Unit: dB.
   * - Valid values: [1,20].
   * - Default value: 8.
   * 
   * @example
   * 8
   */
  loudnessRangeTarget?: string;
  /**
   * @remarks
   * The volume adjustment method. Valid values:
   * 
   * - **auto**: automatic adjustment.
   * - **dynamic**: dynamic adjustment.
   * 
   * - **linear**: linear adjustment.
   * 
   * @example
   * auto
   */
  method?: string;
  /**
   * @remarks
   * The volume adjustment coefficient.
   * 
   * This parameter takes effect only when Method is set to adaptive.
   * 
   * Valid values: [0,1].
   * 
   * Default value: 0.9.
   * 
   * @example
   * 0.9
   */
  peakLevel?: string;
  /**
   * @remarks
   * The peak volume.
   * - This parameter takes effect only when Method is set to dynamic.
   * - Unit: dB.
   * - Valid values: [-9,0].
   * - Default value: -1.
   * 
   * @example
   * -1
   */
  truePeak?: string;
  static names(): { [key: string]: string } {
    return {
      integratedLoudnessTarget: 'IntegratedLoudnessTarget',
      level: 'Level',
      loudnessRangeTarget: 'LoudnessRangeTarget',
      method: 'Method',
      peakLevel: 'PeakLevel',
      truePeak: 'TruePeak',
    };
  }

  static types(): { [key: string]: any } {
    return {
      integratedLoudnessTarget: 'string',
      level: 'string',
      loudnessRangeTarget: 'string',
      method: 'string',
      peakLevel: 'string',
      truePeak: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateTemplateResponseBodyTemplateAudio extends $dara.Model {
  /**
   * @remarks
   * The audio bitrate of the output file.
   * 
   * - Valid values: **[8,1000\]**.
   * - Unit: Kbps.
   * - Default value: **128**.
   * 
   * @example
   * 500
   */
  bitrate?: string;
  /**
   * @remarks
   * The number of audio channels. Default value: **2**.
   * 
   * @example
   * 2
   */
  channels?: string;
  /**
   * @remarks
   * The audio codec format. Default value: **aac**. Valid values:
   * 
   * - **aac**
   * 
   * - **mp3**
   * 
   * - **vorbis**
   * 
   * - **flac**
   * 
   * @example
   * aac
   */
  codec?: string;
  /**
   * @remarks
   * The audio encoding preset. Valid values when **Codec** is set to **aac**:
   * 
   * - **aac_low**
   * 
   * - **aac_he**
   * 
   * - **aac_he_v2**
   * 
   * - **aac_ld**
   * 
   * - **aac_eld**
   * 
   * @example
   * aac_low
   */
  profile?: string;
  /**
   * @remarks
   * The intensity of the independent denoising algorithm.
   * 
   * @example
   * 1
   */
  qscale?: string;
  /**
   * @remarks
   * Specifies whether to delete the audio stream.
   * 
   * - **true**: Deletes the audio stream.
   * - **false**: Retains the audio stream.
   * - Default value: **false**.
   * 
   * @example
   * false
   */
  remove?: string;
  /**
   * @remarks
   * The sampling rate.
   * 
   * - Unit: Hz.
   * - Default value: **44100**.
   * 
   * @example
   * 44100
   */
  samplerate?: string;
  /**
   * @remarks
   * The volume control settings.
   */
  volume?: UpdateTemplateResponseBodyTemplateAudioVolume;
  static names(): { [key: string]: string } {
    return {
      bitrate: 'Bitrate',
      channels: 'Channels',
      codec: 'Codec',
      profile: 'Profile',
      qscale: 'Qscale',
      remove: 'Remove',
      samplerate: 'Samplerate',
      volume: 'Volume',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bitrate: 'string',
      channels: 'string',
      codec: 'string',
      profile: 'string',
      qscale: 'string',
      remove: 'string',
      samplerate: 'string',
      volume: UpdateTemplateResponseBodyTemplateAudioVolume,
    };
  }

  validate() {
    if(this.volume && typeof (this.volume as any).validate === 'function') {
      (this.volume as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateTemplateResponseBodyTemplateContainer extends $dara.Model {
  /**
   * @remarks
   * The container format.
   * 
   * @example
   * mp4
   */
  format?: string;
  static names(): { [key: string]: string } {
    return {
      format: 'Format',
    };
  }

  static types(): { [key: string]: any } {
    return {
      format: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateTemplateResponseBodyTemplateMuxConfigGif extends $dara.Model {
  /**
   * @remarks
   * The palette color dithering method. Valid values for the dithering algorithm: sierra and bayer.
   * 
   * @example
   * bayer
   */
  ditherMode?: string;
  /**
   * @remarks
   * The pause duration of the last frame. Unit: milliseconds.
   * 
   * @example
   * false
   */
  finalDelay?: string;
  /**
   * @remarks
   * The custom palette feature.
   * 
   * @example
   * 0
   */
  isCustomPalette?: string;
  /**
   * @remarks
   * The number of loops.
   * 
   * @example
   * 0
   */
  loop?: string;
  static names(): { [key: string]: string } {
    return {
      ditherMode: 'DitherMode',
      finalDelay: 'FinalDelay',
      isCustomPalette: 'IsCustomPalette',
      loop: 'Loop',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ditherMode: 'string',
      finalDelay: 'string',
      isCustomPalette: 'string',
      loop: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateTemplateResponseBodyTemplateMuxConfigSegment extends $dara.Model {
  /**
   * @remarks
   * The segment duration. Unit: seconds.
   * 
   * @example
   * 10
   */
  duration?: string;
  static names(): { [key: string]: string } {
    return {
      duration: 'Duration',
    };
  }

  static types(): { [key: string]: any } {
    return {
      duration: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateTemplateResponseBodyTemplateMuxConfigWebp extends $dara.Model {
  /**
   * @remarks
   * The number of loops.
   * 
   * @example
   * 0
   */
  loop?: string;
  static names(): { [key: string]: string } {
    return {
      loop: 'Loop',
    };
  }

  static types(): { [key: string]: any } {
    return {
      loop: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateTemplateResponseBodyTemplateMuxConfig extends $dara.Model {
  /**
   * @remarks
   * The muxing configuration for GIF.
   */
  gif?: UpdateTemplateResponseBodyTemplateMuxConfigGif;
  /**
   * @remarks
   * The segment configuration.
   */
  segment?: UpdateTemplateResponseBodyTemplateMuxConfigSegment;
  /**
   * @remarks
   * The muxing configuration for WebP.
   */
  webp?: UpdateTemplateResponseBodyTemplateMuxConfigWebp;
  static names(): { [key: string]: string } {
    return {
      gif: 'Gif',
      segment: 'Segment',
      webp: 'Webp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gif: UpdateTemplateResponseBodyTemplateMuxConfigGif,
      segment: UpdateTemplateResponseBodyTemplateMuxConfigSegment,
      webp: UpdateTemplateResponseBodyTemplateMuxConfigWebp,
    };
  }

  validate() {
    if(this.gif && typeof (this.gif as any).validate === 'function') {
      (this.gif as any).validate();
    }
    if(this.segment && typeof (this.segment as any).validate === 'function') {
      (this.segment as any).validate();
    }
    if(this.webp && typeof (this.webp as any).validate === 'function') {
      (this.webp as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateTemplateResponseBodyTemplateTransConfig extends $dara.Model {
  /**
   * @remarks
   * The resolution rewriting method. Default value: **none**. Valid values:
   * 
   * - rescale: range stretching
   * 
   * - crop: batch cropping
   * 
   * - none: no change.
   * 
   * @example
   * none
   */
  adjDarMethod?: string;
  /**
   * @remarks
   * Specifies whether to check the audio bitrate. If the output audio bitrate is greater than the source audio bitrate, the output audio bitrate is considered equal to the source audio bitrate, and the specified audio bitrate parameter does not take effect. The priority of this parameter is lower than that of IsCheckAudioBitrateFail.
   * - **true**: Checks the audio bitrate.
   * - **false**: Does not check the audio bitrate.
   * - Default value:
   *     - If the parameter is empty and the codec is different from that of the input source: false.
   *     - If the parameter is empty and the codec is the same as that of the input source: true.
   * 
   * @example
   * false
   */
  isCheckAudioBitrate?: string;
  /**
   * @remarks
   * Specifies whether to check the audio bitrate. The priority of this parameter is higher than that of IsCheckAudioBitrate.
   * 
   * - **true**: Checks the audio bitrate.
   * - **false**: Does not check the audio bitrate.
   * - Default value: **false**.
   * 
   * @example
   * false
   */
  isCheckAudioBitrateFail?: string;
  /**
   * @remarks
   * Specifies whether to check the resolution. If the output resolution is greater than the input resolution (based on width or height), the output resolution is set to the input resolution.
   * - **true**: Checks the resolution.
   * - **false**: Does not check the resolution.
   * - Default value: **false**.
   * 
   * @example
   * false
   */
  isCheckReso?: string;
  /**
   * @remarks
   * Specifies whether to check the resolution. If the output resolution is greater than the input resolution (based on width or height), a transcoding failure is returned.
   * - **true**: Checks the resolution.
   * - **false**: Does not check the resolution.
   * - Default value: **false**.
   * 
   * @example
   * false
   */
  isCheckResoFail?: string;
  /**
   * @remarks
   * Specifies whether to check the video bitrate. If the output video bitrate is greater than the input video bitrate, the output video bitrate is set to the input video bitrate.
   * - **true**: Checks the video bitrate.
   * - **false**: Does not check the video bitrate.
   * - Default value: **false**.
   * 
   * @example
   * false
   */
  isCheckVideoBitrate?: string;
  /**
   * @remarks
   * Specifies whether to check the video bitrate. The priority of this parameter is higher than that of IsCheckVideoBitrate.
   * 
   * - **true**: Checks the video bitrate.
   * - **false**: Does not check the video bitrate.
   * - Default value: **false**.
   * 
   * @example
   * false
   */
  isCheckVideoBitrateFail?: string;
  /**
   * @remarks
   * The transcoding mode. Default value: **onepass**. Valid values:
   * 
   * - **onepass**
   * 
   * - **twopass**
   * 
   * - **CBR**
   * 
   * @example
   * onepass
   */
  transMode?: string;
  static names(): { [key: string]: string } {
    return {
      adjDarMethod: 'AdjDarMethod',
      isCheckAudioBitrate: 'IsCheckAudioBitrate',
      isCheckAudioBitrateFail: 'IsCheckAudioBitrateFail',
      isCheckReso: 'IsCheckReso',
      isCheckResoFail: 'IsCheckResoFail',
      isCheckVideoBitrate: 'IsCheckVideoBitrate',
      isCheckVideoBitrateFail: 'IsCheckVideoBitrateFail',
      transMode: 'TransMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adjDarMethod: 'string',
      isCheckAudioBitrate: 'string',
      isCheckAudioBitrateFail: 'string',
      isCheckReso: 'string',
      isCheckResoFail: 'string',
      isCheckVideoBitrate: 'string',
      isCheckVideoBitrateFail: 'string',
      transMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateTemplateResponseBodyTemplateVideoBitrateBnd extends $dara.Model {
  /**
   * @remarks
   * The maximum total bitrate. Unit: Kbps.
   * 
   * @example
   * 500
   */
  max?: string;
  /**
   * @remarks
   * The minimum total bitrate. Unit: Kbps.
   * 
   * @example
   * 100
   */
  min?: string;
  static names(): { [key: string]: string } {
    return {
      max: 'Max',
      min: 'Min',
    };
  }

  static types(): { [key: string]: any } {
    return {
      max: 'string',
      min: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateTemplateResponseBodyTemplateVideoNarrowBand extends $dara.Model {
  /**
   * @remarks
   * The maximum dynamic bitrate. After this parameter is specified, the average bitrate ranges within (0, 1000000].
   * 
   * @example
   * 3000
   */
  abrmax?: number;
  /**
   * @remarks
   * The maximum multiplier for the upper bitrate limit. After this parameter is specified, the abrmax value does not exceed X times the bitrate of the source video. Valid values: (0, 1.0].
   * 
   * @example
   * 1.0
   */
  maxAbrRatio?: number;
  /**
   * @remarks
   * The Narrowband HD version. Valid values: 1.0.
   * 
   * @example
   * 1.0
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      abrmax: 'Abrmax',
      maxAbrRatio: 'MaxAbrRatio',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      abrmax: 'number',
      maxAbrRatio: 'number',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateTemplateResponseBodyTemplateVideo extends $dara.Model {
  /**
   * @remarks
   * The average video bitrate. Unit: Kbps.
   * 
   * @example
   * 200
   */
  bitrate?: string;
  /**
   * @remarks
   * The average video bitrate range.
   */
  bitrateBnd?: UpdateTemplateResponseBodyTemplateVideoBitrateBnd;
  /**
   * @remarks
   * The buffer size.
   * 
   * - Unit: Kb.
   * - Default value: **6000**.
   * 
   * @example
   * 6000
   */
  bufsize?: string;
  /**
   * @remarks
   * The codec format. Default value: **H.264**.
   * 
   * @example
   * H.264
   */
  codec?: string;
  /**
   * @remarks
   * The constant rate factor (CRF) for bitrate and quality control.
   * 
   * - Default value: If the encoding format is H.264, the default value is **23**. If the encoding format is H.265, the default value is **26**.
   * - If Crf is specified, the Bitrate parameter becomes invalid.
   * 
   * @example
   * 15
   */
  crf?: string;
  /**
   * @remarks
   * The video cropping mode. Two modes are supported:
   * - **Automatic black border detection and cropping**: Set the value to "border".
   * - **Custom cropping**: Crop the video by using a custom format. Parameter format: width:height:left:top. Example: 1280:800:0:140.
   * 
   * @example
   * border
   */
  crop?: string;
  /**
   * @remarks
   * The video quality control level.
   * 
   * @example
   * 10
   */
  degrain?: string;
  /**
   * @remarks
   * The frame rate.
   * 
   * - If the frame rate of the input file exceeds 60, the value 60 is used.
   * - Default value: **the frame rate of the input file**.
   * 
   * @example
   * 25
   */
  fps?: string;
  /**
   * @remarks
   * The maximum number of frames between keyframes. Default value: **250**.
   * 
   * @example
   * 10
   */
  gop?: string;
  /**
   * @remarks
   * Specifies whether to enable the HDR to SDR conversion feature. When enabled, HDR videos are converted to SDR videos.
   * 
   * @example
   * true
   */
  hdr2sdr?: string;
  /**
   * @remarks
   * The height.
   * 
   * - Unit: px.
   * - Default value: **the original height of the video**.
   * 
   * @example
   * 800
   */
  height?: string;
  /**
   * @remarks
   * Specifies whether to enable the adaptive landscape and portrait mode (long and short edge mode).
   * 
   * - The width of the transcoded output corresponds to the long edge of the input video (the height for portrait videos), and the height corresponds to the short edge (the width for portrait videos).
   * - **true**: Enabled.
   * - **false**: Disabled.
   * - Default value: **false**.
   * 
   * @example
   * false
   */
  longShortMode?: string;
  /**
   * @remarks
   * The maximum frame rate.
   * 
   * @example
   * 60
   */
  maxFps?: string;
  /**
   * @remarks
   * The peak video bitrate. Unit: Kbps.
   * 
   * @example
   * 500
   */
  maxrate?: string;
  /**
   * @remarks
   * The Narrowband HD settings.
   */
  narrowBand?: UpdateTemplateResponseBodyTemplateVideoNarrowBand;
  /**
   * @remarks
   * The black border padding for the video.  
   * 
   * - Parameter format: width:height:left:top.
   * 
   * - Example: 1280:800:0:140.
   * 
   * @example
   * 1280:800:0:140
   */
  pad?: string;
  /**
   * @remarks
   * The video color format. Valid values: standard color formats such as yuv420p and yuvj420p.
   * 
   * @example
   * yuv420p
   */
  pixFmt?: string;
  /**
   * @remarks
   * The video algorithm preset. Default value: **medium**. Valid values:
   * 
   * - **veryfast**: ultra fast.
   * 
   * - **fast**: fast.
   * 
   * - **medium**: medium.
   * 
   * - **slow**: slow.
   * 
   * - **slower**: ultra slow.
   * 
   * @example
   * medium
   */
  preset?: string;
  /**
   * @remarks
   * The encoding profile.
   * 
   * - **baseline**: For mobile devices.
   * - **main**: For standard-resolution devices.
   * - **high**: For high-resolution devices.
   * - Default value: **high**.
   * 
   * @example
   * high
   */
  profile?: string;
  /**
   * @remarks
   * The intensity of the independent denoising algorithm.
   * 
   * @example
   * 1
   */
  qscale?: string;
  /**
   * @remarks
   * Specifies whether to delete the video stream.	
   * 
   * - **true**: Deletes the video stream.
   * - **false**: Retains the video stream.
   * - Default value: **false**.
   * 
   * @example
   * false
   */
  remove?: string;
  /**
   * @remarks
   * The resolution adjustment priority.
   * 
   * @example
   * 1
   */
  resoPriority?: string;
  /**
   * @remarks
   * The scan mode. Valid values:
   * 
   * - **interlaced**: interlaced scan.
   * 
   * - **progressive**: progressive scan.
   * 
   * @example
   * interlaced
   */
  scanMode?: string;
  /**
   * @remarks
   * The video width.
   * 
   * - Unit: px.
   * - Default value: **the original width of the video**.
   * 
   * @example
   * 256
   */
  width?: string;
  static names(): { [key: string]: string } {
    return {
      bitrate: 'Bitrate',
      bitrateBnd: 'BitrateBnd',
      bufsize: 'Bufsize',
      codec: 'Codec',
      crf: 'Crf',
      crop: 'Crop',
      degrain: 'Degrain',
      fps: 'Fps',
      gop: 'Gop',
      hdr2sdr: 'Hdr2sdr',
      height: 'Height',
      longShortMode: 'LongShortMode',
      maxFps: 'MaxFps',
      maxrate: 'Maxrate',
      narrowBand: 'NarrowBand',
      pad: 'Pad',
      pixFmt: 'PixFmt',
      preset: 'Preset',
      profile: 'Profile',
      qscale: 'Qscale',
      remove: 'Remove',
      resoPriority: 'ResoPriority',
      scanMode: 'ScanMode',
      width: 'Width',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bitrate: 'string',
      bitrateBnd: UpdateTemplateResponseBodyTemplateVideoBitrateBnd,
      bufsize: 'string',
      codec: 'string',
      crf: 'string',
      crop: 'string',
      degrain: 'string',
      fps: 'string',
      gop: 'string',
      hdr2sdr: 'string',
      height: 'string',
      longShortMode: 'string',
      maxFps: 'string',
      maxrate: 'string',
      narrowBand: UpdateTemplateResponseBodyTemplateVideoNarrowBand,
      pad: 'string',
      pixFmt: 'string',
      preset: 'string',
      profile: 'string',
      qscale: 'string',
      remove: 'string',
      resoPriority: 'string',
      scanMode: 'string',
      width: 'string',
    };
  }

  validate() {
    if(this.bitrateBnd && typeof (this.bitrateBnd as any).validate === 'function') {
      (this.bitrateBnd as any).validate();
    }
    if(this.narrowBand && typeof (this.narrowBand as any).validate === 'function') {
      (this.narrowBand as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateTemplateResponseBodyTemplate extends $dara.Model {
  /**
   * @remarks
   * The audio codec configuration.
   */
  audio?: UpdateTemplateResponseBodyTemplateAudio;
  /**
   * @remarks
   * The container.
   */
  container?: UpdateTemplateResponseBodyTemplateContainer;
  /**
   * @remarks
   * The transcoding template ID.
   * 
   * @example
   * 16f01ad6175e4230ac42bb5182cd****
   */
  id?: string;
  /**
   * @remarks
   * The transcoding muxing configuration.
   */
  muxConfig?: UpdateTemplateResponseBodyTemplateMuxConfig;
  /**
   * @remarks
   * The template name.
   * 
   * @example
   * MPS-example
   */
  name?: string;
  /**
   * @remarks
   * The status of the template.
   * 
   * - **Normal**: Normal.
   * 
   * - **Deleted**: Deleted.
   * 
   * @example
   * Normal
   */
  state?: string;
  /**
   * @remarks
   * The general transcoding configuration.
   */
  transConfig?: UpdateTemplateResponseBodyTemplateTransConfig;
  /**
   * @remarks
   * The video codec configuration.
   */
  video?: UpdateTemplateResponseBodyTemplateVideo;
  static names(): { [key: string]: string } {
    return {
      audio: 'Audio',
      container: 'Container',
      id: 'Id',
      muxConfig: 'MuxConfig',
      name: 'Name',
      state: 'State',
      transConfig: 'TransConfig',
      video: 'Video',
    };
  }

  static types(): { [key: string]: any } {
    return {
      audio: UpdateTemplateResponseBodyTemplateAudio,
      container: UpdateTemplateResponseBodyTemplateContainer,
      id: 'string',
      muxConfig: UpdateTemplateResponseBodyTemplateMuxConfig,
      name: 'string',
      state: 'string',
      transConfig: UpdateTemplateResponseBodyTemplateTransConfig,
      video: UpdateTemplateResponseBodyTemplateVideo,
    };
  }

  validate() {
    if(this.audio && typeof (this.audio as any).validate === 'function') {
      (this.audio as any).validate();
    }
    if(this.container && typeof (this.container as any).validate === 'function') {
      (this.container as any).validate();
    }
    if(this.muxConfig && typeof (this.muxConfig as any).validate === 'function') {
      (this.muxConfig as any).validate();
    }
    if(this.transConfig && typeof (this.transConfig as any).validate === 'function') {
      (this.transConfig as any).validate();
    }
    if(this.video && typeof (this.video as any).validate === 'function') {
      (this.video as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateTemplateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 5E4FB22E-B9EA-4E24-8FFC-B407EA71QW21
   */
  requestId?: string;
  /**
   * @remarks
   * The transcoding template type.
   */
  template?: UpdateTemplateResponseBodyTemplate;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      template: 'Template',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      template: UpdateTemplateResponseBodyTemplate,
    };
  }

  validate() {
    if(this.template && typeof (this.template as any).validate === 'function') {
      (this.template as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

