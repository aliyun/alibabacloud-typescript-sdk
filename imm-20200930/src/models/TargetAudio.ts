// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TargetAudioFilterAudio extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to mix all audio tracks into a single track. Valid values:
   * 
   * - false: No.
   * 
   * - true: Yes.
   * Default value: false.
   * 
   * @example
   * false
   */
  mixing?: boolean;
  static names(): { [key: string]: string } {
    return {
      mixing: 'Mixing',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mixing: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TargetAudioTranscodeAudio extends $dara.Model {
  /**
   * @remarks
   * The audio bitrate. This parameter is mutually exclusive with the **Quality** parameter. Unit: bits per second (bps). Valid values: 1000 to 10000000.
   * 
   * @example
   * 64000
   */
  bitrate?: number;
  /**
   * @remarks
   * The audio bitrate option. Valid values:
   * 
   * - fixed: Always uses the specified target audio bitrate.
   * - adaptive: Uses the source audio bitrate if it is lower than the specified target audio bitrate.
   * - fall: Returns a failure if the source audio bitrate is lower than the specified target audio bitrate.
   * 
   * Default value:
   * - When the API is CreateMediaConvert, the default value is fixed.
   * - When the API is GenerateVideoPlaylist, the default value is adaptive.
   * 
   * > This parameter must be set together with the **Bitrate** parameter.
   * 
   * @example
   * fixed
   */
  bitrateOption?: string;
  /**
   * @remarks
   * The audio sampling bit depth. Valid values: 16 and 24.
   * >Notice: This parameter is valid only when **Codec** is set to flac.
   * 
   * @example
   * 16
   */
  bitsPerSample?: number;
  /**
   * @remarks
   * The number of audio channels. By default, the number of channels in the source audio is retained. Valid values: 1 to 8.
   * 
   * > The number of supported channels varies by format. mp3 supports only mono and stereo. ac3 supports up to 6 channels (5.1). amr supports only mono.
   * 
   * @example
   * 2
   */
  channel?: number;
  /**
   * @remarks
   * The audio encoding format. Valid values:
   * 
   * - When the API is CreateMediaConvert: copy (default), mp3, vorbis, aac, flac, ac3, opus, and amr.
   * - When the API is GenerateVideoPlaylist: aac (default).
   * 
   * > When this parameter is set to copy, the audio streams to be processed are directly copied to the output file. In this case, the other parameters under **TranscodeAudio** are invalid. The copy value cannot be used for audio concatenation and is typically used in remuxing scenarios.
   * 
   * @example
   * aac
   */
  codec?: string;
  /**
   * @remarks
   * The audio quality. This parameter is mutually exclusive with the **Bitrate** parameter. Valid values: 0 to 100. A larger value indicates higher quality.
   * 
   * @example
   * 6
   */
  quality?: number;
  /**
   * @remarks
   * The audio sampling rate. Unit: Hz. By default, the sampling rate of the source audio is retained. Valid values: 8000, 12025, 12000, 16000, 22050, 24000, 32000, 44100, 48000, 64000, 88200, and 96000.
   * 
   * > The supported sampling rates vary by format. mp3 supports only 48 kHz and below. opus supports 8 kHz, 12 kHz, 16 kHz, 24 kHz, and 48 kHz. ac3 supports 32 kHz, 44.1 kHz, and 48 kHz. amr supports only 8 kHz and 16 kHz.
   * 
   * @example
   * 12050
   */
  sampleRate?: number;
  /**
   * @remarks
   * The audio sampling rate option. Valid values:
   * 
   * - fixed: Always uses the specified target audio sampling rate.
   * - adaptive: Uses the source audio sampling rate if it is lower than the specified target audio sampling rate.
   * - fall: Returns a failure if the source audio sampling rate is lower than the specified target audio sampling rate.
   * 
   * Default value:
   * - When the API is CreateMediaConvert, the default value is fixed.
   * - When the API is GenerateVideoPlaylist, the default value is adaptive.
   * 
   * > This parameter must be set together with the **SampleRate** parameter.
   * 
   * @example
   * fixed
   */
  sampleRateOption?: string;
  static names(): { [key: string]: string } {
    return {
      bitrate: 'Bitrate',
      bitrateOption: 'BitrateOption',
      bitsPerSample: 'BitsPerSample',
      channel: 'Channel',
      codec: 'Codec',
      quality: 'Quality',
      sampleRate: 'SampleRate',
      sampleRateOption: 'SampleRateOption',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bitrate: 'number',
      bitrateOption: 'string',
      bitsPerSample: 'number',
      channel: 'number',
      codec: 'string',
      quality: 'number',
      sampleRate: 'number',
      sampleRateOption: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TargetAudio extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to disable audio processing. Valid values:
   * 
   * - true: Disables audio processing. The output file does not contain an audio stream.
   * - false: Does not disable audio processing.
   * Default value: false.
   * 
   * @example
   * false
   */
  disableAudio?: boolean;
  /**
   * @remarks
   * The audio processing parameters. This parameter is invalid when the **TranscodeAudio** parameter is empty or **TranscodeAudio.Codec** is set to copy.
   * 
   * > This parameter is not supported when the API is GenerateVideoPlaylist.
   */
  filterAudio?: TargetAudioFilterAudio;
  /**
   * @remarks
   * The list of audio stream index numbers in the source file to be processed. An empty value indicates that the audio stream with the smallest index number (the first audio stream) is processed. This is the default value. An index number greater than 100 indicates that all audio streams are processed.
   * 
   * - Example: `[0,1]` processes the audio streams with index numbers 0 and 1. `[1]` processes the audio stream with index number 1. `[101]` processes all audio streams.
   * 
   * > Only audio streams with existing index numbers are processed. If the audio stream corresponding to an index number does not exist, the index number is ignored.
   */
  stream?: number[];
  /**
   * @remarks
   * The audio transcoding parameters. An empty value indicates that audio processing is disabled and the output file does not contain an audio stream.
   * 
   * > Do not disable audio processing by setting this parameter to an empty value.
   */
  transcodeAudio?: TargetAudioTranscodeAudio;
  static names(): { [key: string]: string } {
    return {
      disableAudio: 'DisableAudio',
      filterAudio: 'FilterAudio',
      stream: 'Stream',
      transcodeAudio: 'TranscodeAudio',
    };
  }

  static types(): { [key: string]: any } {
    return {
      disableAudio: 'boolean',
      filterAudio: TargetAudioFilterAudio,
      stream: { 'type': 'array', 'itemType': 'number' },
      transcodeAudio: TargetAudioTranscodeAudio,
    };
  }

  validate() {
    if(this.filterAudio && typeof (this.filterAudio as any).validate === 'function') {
      (this.filterAudio as any).validate();
    }
    if(Array.isArray(this.stream)) {
      $dara.Model.validateArray(this.stream);
    }
    if(this.transcodeAudio && typeof (this.transcodeAudio as any).validate === 'function') {
      (this.transcodeAudio as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

