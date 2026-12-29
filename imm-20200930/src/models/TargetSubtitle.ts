// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TargetSubtitleExtractSubtitle extends $dara.Model {
  /**
   * @remarks
   * The output format for subtitle extraction. Valid values:
   * 
   * - ass
   * - srt
   * - webvtt
   * 
   * @example
   * webvtt
   */
  format?: string;
  /**
   * @remarks
   * The OSS URL prefix for saving extracted subtitles.
   * The URL format is oss://bucket/object, where bucket is the name of the OSS bucket that resides in the same region as the current project, and object is the full path of the file including the file name extension.
   * - Example: If the URI is oss://examplebucket/outputSubtitle, multiple OSS files with URLs in the format of oss://examplebucket/outputSubtitle_${index}.${ext} are generated, where ${ext} is the file name extension of the subtitle file, and ${index} is the 0-based sequence number of the generated subtitle file corresponding to the subtitle stream of the source video.
   * 
   * @example
   * oss://test-bucket/extractsubtitle
   */
  URI?: string;
  static names(): { [key: string]: string } {
    return {
      format: 'Format',
      URI: 'URI',
    };
  }

  static types(): { [key: string]: any } {
    return {
      format: 'string',
      URI: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TargetSubtitle extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to disable subtitle processing. Valid values:
   * 
   * - true: Disables subtitle processing. Subtitles will not be included in the output file.
   * - false: Does not disable subtitle processing. Default value.
   * 
   * > When the API operation is GenerateVideoPlaylist and subtitles are generated, this field is required and must be set to false.
   * 
   * @example
   * false
   */
  disableSubtitle?: boolean;
  /**
   * @remarks
   * The subtitle extraction configuration.
   * > When the API operation is GenerateVideoPlaylist, this field is not supported.
   */
  extractSubtitle?: TargetSubtitleExtractSubtitle;
  /**
   * @remarks
   * The list of subtitle stream index numbers in the source file to be processed. An empty value (default) or an index number greater than 100 indicates that all subtitle streams are processed.
   * 
   * - Example: `[0,1]` processes the subtitle streams with index numbers 0 and 1; `[1]` processes the subtitle stream with index number 1; `[101]` processes all subtitle streams.
   * 
   * > Only subtitle streams with existing index numbers are processed. If a subtitle stream corresponding to an index number does not exist, the index number is ignored.
   */
  stream?: number[];
  static names(): { [key: string]: string } {
    return {
      disableSubtitle: 'DisableSubtitle',
      extractSubtitle: 'ExtractSubtitle',
      stream: 'Stream',
    };
  }

  static types(): { [key: string]: any } {
    return {
      disableSubtitle: 'boolean',
      extractSubtitle: TargetSubtitleExtractSubtitle,
      stream: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(this.extractSubtitle && typeof (this.extractSubtitle as any).validate === 'function') {
      (this.extractSubtitle as any).validate();
    }
    if(Array.isArray(this.stream)) {
      $dara.Model.validateArray(this.stream);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

