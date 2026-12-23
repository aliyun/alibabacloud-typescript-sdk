// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CredentialConfig } from "./CredentialConfig";
import { Notification } from "./Notification";
import { TargetAudio } from "./TargetAudio";
import { TargetImage } from "./TargetImage";
import { TargetSubtitle } from "./TargetSubtitle";
import { TargetVideo } from "./TargetVideo";


export class CreateMediaConvertTaskRequestSourcesSubtitles extends $dara.Model {
  /**
   * @remarks
   * The subtitle language. The reference standard is ISO 639-2. Default value: empty.
   * 
   * @example
   * eng
   */
  language?: string;
  /**
   * @remarks
   * The subtitle delay time, in seconds. Default value: 0.
   * 
   * @example
   * 10.5
   */
  timeOffset?: number;
  /**
   * @remarks
   * The OSS URL format is `oss://${Bucket}/${Object}`, where `${Bucket}` is the name of the OSS bucket in the same area as the current project, and `${Object}` is the full path of the file including the file name extension.
   * Supported subtitle formats: srt, vtt, mov_text, ass, dvd_sub, and pgs.
   * 
   * @example
   * oss://test-bucket/test-object
   */
  URI?: string;
  static names(): { [key: string]: string } {
    return {
      language: 'Language',
      timeOffset: 'TimeOffset',
      URI: 'URI',
    };
  }

  static types(): { [key: string]: any } {
    return {
      language: 'string',
      timeOffset: 'number',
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

export class CreateMediaConvertTaskRequestSources extends $dara.Model {
  /**
   * @remarks
   * The alignment policy for adding audio and video streams. Valid values:
   * - false (default): No alignment.
   * - loop: Loops audio and video content for alignment.
   * - pad: Aligns video by padding silent frames and black frames.
   * > - This parameter is valid only when the Attached parameter is set to true.
   * 
   * @example
   * false
   */
  alignMode?: string;
  /**
   * @remarks
   * Specifies whether to add the current source media file as a synchronously played audio or video stream to the output media file. Default value: false.
   * 
   * > - The Attached parameter of the source pointed to by the AlignmentIndex parameter cannot be set to true.
   * 
   * @example
   * false
   */
  attached?: boolean;
  /**
   * @remarks
   * Specifies whether to disable the audio in the source media file. Valid values:
   * 
   * - true: Disabled.
   * - false (default): Not disabled.
   * 
   * @example
   * false
   */
  disableAudio?: boolean;
  /**
   * @remarks
   * Specifies whether to disable the video in the source media file. Valid values:
   * 
   * - true: Disabled.
   * - false (default): Not disabled.
   * 
   * @example
   * false
   */
  disableVideo?: boolean;
  /**
   * @remarks
   * The duration of media transcoding, in seconds. Default value: 0, which indicates transcoding until the end of the video.
   * 
   * @example
   * 0
   */
  duration?: number;
  /**
   * @remarks
   * The start time of media transcoding, in seconds. Valid values:
   * - 0 (default): Transcoding starts from the beginning of the media.
   * - n (greater than 0): Transcoding starts n seconds after the beginning of the media.
   * 
   * @example
   * 0
   */
  startTime?: number;
  /**
   * @remarks
   * The list of subtitles to add. Default value: empty.
   */
  subtitles?: CreateMediaConvertTaskRequestSourcesSubtitles[];
  /**
   * @remarks
   * The OSS URL format is `oss://${Bucket}/${Object}`, where `${Bucket}` is the name of the OSS bucket in the same area as the current project, and `${Object}` is the full path of the file including the file name extension.
   * 
   * @example
   * oss://test-bucket/test-object
   */
  URI?: string;
  static names(): { [key: string]: string } {
    return {
      alignMode: 'AlignMode',
      attached: 'Attached',
      disableAudio: 'DisableAudio',
      disableVideo: 'DisableVideo',
      duration: 'Duration',
      startTime: 'StartTime',
      subtitles: 'Subtitles',
      URI: 'URI',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alignMode: 'string',
      attached: 'boolean',
      disableAudio: 'boolean',
      disableVideo: 'boolean',
      duration: 'number',
      startTime: 'number',
      subtitles: { 'type': 'array', 'itemType': CreateMediaConvertTaskRequestSourcesSubtitles },
      URI: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.subtitles)) {
      $dara.Model.validateArray(this.subtitles);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateMediaConvertTaskRequestTargetGroupsTargetsSegment extends $dara.Model {
  /**
   * @remarks
   * The segment duration, in seconds.
   * 
   * @example
   * 30
   */
  duration?: number;
  /**
   * @remarks
   * The media packaging format. Only hls is supported.
   * 
   * @example
   * hls
   */
  format?: string;
  /**
   * @remarks
   * The start number of segments. Default value: 0.
   * 
   * @example
   * 5
   */
  startNumber?: number;
  static names(): { [key: string]: string } {
    return {
      duration: 'Duration',
      format: 'Format',
      startNumber: 'StartNumber',
    };
  }

  static types(): { [key: string]: any } {
    return {
      duration: 'number',
      format: 'string',
      startNumber: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateMediaConvertTaskRequestTargetGroupsTargets extends $dara.Model {
  /**
   * @remarks
   * The audio processing parameter settings.
   * >Notice: If Audio is empty, the first audio stream (if any) is directly copied to the output file.
   * </notice>
   */
  audio?: TargetAudio;
  /**
   * @remarks
   * The packaging container type. Only mp4 and ts are supported.
   * 
   * @example
   * mp4
   */
  container?: string;
  /**
   * @remarks
   * The media packaging configurations.
   */
  segment?: CreateMediaConvertTaskRequestTargetGroupsTargetsSegment;
  /**
   * @remarks
   * The media playback speed setting. Valid values: [0.5, 1.0]. Default value: 1.0.
   * > The ratio of the default playback speed of the transcoded media file to that of the source media file. This is not speed-adjusted transcoding.
   * 
   * @example
   * 1.0
   */
  speed?: number;
  /**
   * @remarks
   * Specifies whether to remove metadata. Default value: false.
   */
  stripMetadata?: boolean;
  /**
   * @remarks
   * The subtitle processing parameter settings. 
   * >Notice: You must use the Subtitle.ExtractSubtitle parameter to package subtitle streams. The Subtitle.ExtractSubtitle.URI must be in the same directory as TargetGroups.URI or in its subdirectory. Subtitle.ExtractSubtitle.Format must be set to vtt. You only need to configure this in one Target to package all subtitle streams.
   */
  subtitle?: TargetSubtitle;
  /**
   * @remarks
   * The OSS address of the HLS Media Playlist file output by the packaging subtask.
   * >Notice: This URI must be in the same directory as or a subdirectory of TargetGroups.URI.
   * 
   * @example
   * oss://test-bucket/test-target-object.mp4
   */
  URI?: string;
  /**
   * @remarks
   * The video processing parameter settings.
   * >Notice: If Video is empty, the first video stream (if any) is directly copied to the output file.
   * </notice>
   */
  video?: TargetVideo;
  static names(): { [key: string]: string } {
    return {
      audio: 'Audio',
      container: 'Container',
      segment: 'Segment',
      speed: 'Speed',
      stripMetadata: 'StripMetadata',
      subtitle: 'Subtitle',
      URI: 'URI',
      video: 'Video',
    };
  }

  static types(): { [key: string]: any } {
    return {
      audio: TargetAudio,
      container: 'string',
      segment: CreateMediaConvertTaskRequestTargetGroupsTargetsSegment,
      speed: 'number',
      stripMetadata: 'boolean',
      subtitle: TargetSubtitle,
      URI: 'string',
      video: TargetVideo,
    };
  }

  validate() {
    if(this.audio && typeof (this.audio as any).validate === 'function') {
      (this.audio as any).validate();
    }
    if(this.segment && typeof (this.segment as any).validate === 'function') {
      (this.segment as any).validate();
    }
    if(this.subtitle && typeof (this.subtitle as any).validate === 'function') {
      (this.subtitle as any).validate();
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

export class CreateMediaConvertTaskRequestTargetGroups extends $dara.Model {
  /**
   * @remarks
   * The list of media packaging subtasks. Each Target corresponds to a variant stream (#EXT-X-STREAM-INF) in the HLS Master Playlist and generates the corresponding HLS Media Playlist.
   */
  targets?: CreateMediaConvertTaskRequestTargetGroupsTargets[];
  /**
   * @remarks
   * The OSS address of the HLS Master Playlist file output by the packaging task.
   * 
   * @example
   * oss://test-bucket/test-object/master.m3u8
   */
  URI?: string;
  static names(): { [key: string]: string } {
    return {
      targets: 'Targets',
      URI: 'URI',
    };
  }

  static types(): { [key: string]: any } {
    return {
      targets: { 'type': 'array', 'itemType': CreateMediaConvertTaskRequestTargetGroupsTargets },
      URI: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.targets)) {
      $dara.Model.validateArray(this.targets);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateMediaConvertTaskRequestTargetsAttachedPicture extends $dara.Model {
  /**
   * @remarks
   * The list of index numbers of the source file cover images to be processed. A null value (default) indicates that no cover images are retained. An index number of -1 indicates that all cover images are retained. 
   * 
   * - Example: [0,1] processes the cover images with index numbers 0 and 1; [1] processes the cover image with index number 1; [-1] processes all cover images.
   * 
   * > Only cover images with existing index numbers are processed. If the cover image corresponding to an index number does not exist, the index number is ignored.
   */
  stream?: number[];
  static names(): { [key: string]: string } {
    return {
      stream: 'Stream',
    };
  }

  static types(): { [key: string]: any } {
    return {
      stream: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.stream)) {
      $dara.Model.validateArray(this.stream);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateMediaConvertTaskRequestTargetsData extends $dara.Model {
  /**
   * @remarks
   * The list of index numbers of the source file data streams to be processed. A null value (default) indicates that no data streams are retained. An index number of -1 indicates that all data streams are retained.
   * 
   * - Example: [0,1] processes the data streams with index numbers 0 and 1; [1] processes the data stream with index number 1; [-1] processes all data streams.
   * 
   * > Only data streams with existing index numbers are processed. If the data stream corresponding to an index number does not exist, the index number is ignored.
   */
  stream?: number[];
  static names(): { [key: string]: string } {
    return {
      stream: 'Stream',
    };
  }

  static types(): { [key: string]: any } {
    return {
      stream: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.stream)) {
      $dara.Model.validateArray(this.stream);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateMediaConvertTaskRequestTargetsSegment extends $dara.Model {
  /**
   * @remarks
   * The segment length, in seconds.
   * 
   * @example
   * 30
   */
  duration?: number;
  /**
   * @remarks
   * The media segmentation format. Valid values:
   * - hls
   * - dash
   * 
   * @example
   * hls
   */
  format?: string;
  /**
   * @remarks
   * The start number. This parameter is supported only for hls. Default value: 0.
   * 
   * @example
   * 5
   */
  startNumber?: number;
  static names(): { [key: string]: string } {
    return {
      duration: 'Duration',
      format: 'Format',
      startNumber: 'StartNumber',
    };
  }

  static types(): { [key: string]: any } {
    return {
      duration: 'number',
      format: 'string',
      startNumber: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateMediaConvertTaskRequestTargets extends $dara.Model {
  /**
   * @remarks
   * The cover image retention configurations. By default, cover images are not retained.
   * >Notice: Cover images can be retained only when Container is set to mp4 or mkv.
   */
  attachedPicture?: CreateMediaConvertTaskRequestTargetsAttachedPicture;
  /**
   * @remarks
   * The audio processing parameter settings.
   * >Notice: If Audio is empty, the first audio stream (if any) is directly copied to the output file.
   * </notice>
   */
  audio?: TargetAudio;
  /**
   * @remarks
   * The media container type. Valid values:
   * - Audio and video containers: mp4, mkv, mov, asf, avi, mxf, ts, and flv.
   * - Audio containers: mp3, aac, flac, oga, ac3, and opus.
   * >Notice: The Container and URI parameters must be set at the same time. If you only extract subtitles, extract frames, generate sprite images, or convert media to animated images, you must set both Container and URI to null. In this case, parameters such as Segment, Video, Audio, and Speed are invalid.
   * </notice>
   * 
   * @example
   * mp4
   */
  container?: string;
  /**
   * @remarks
   * The data stream retention configurations. By default, data streams are not retained.
   * >Notice: Data streams can be retained only when Container is set to mp4.
   */
  data?: CreateMediaConvertTaskRequestTargetsData;
  /**
   * @remarks
   * The parameter settings for frame capture, sprite snapshot capture, and animated image generation.
   */
  image?: TargetImage;
  /**
   * @remarks
   * The media segmentation settings. By default, segmentation is not performed.
   */
  segment?: CreateMediaConvertTaskRequestTargetsSegment;
  /**
   * @remarks
   * The media playback speed setting. Valid values: [0.5, 1.0]. Default value: 1.0.
   * > The ratio of the default playback speed of the transcoded media file to that of the source media file. This is not speed-adjusted transcoding.
   * 
   * @example
   * 1.0
   */
  speed?: number;
  /**
   * @remarks
   * Specifies whether to remove metadata such as `title` and `album` from the media file. Default value: false.
   */
  stripMetadata?: boolean;
  /**
   * @remarks
   * The subtitle processing parameter settings.
   * >Notice: If Subtitle is empty, the first subtitle stream (if any) is directly copied to the output file.
   * </notice>
   */
  subtitle?: TargetSubtitle;
  /**
   * @remarks
   * The OSS URL of the media transcoding output file.
   * 
   * The OSS URL format is `oss://${Bucket}/${Object}`, where `${Bucket}` is the name of the OSS bucket in the same region as the current project, and `${Object}` is the full path of the file including the file extension.
   * - If **URI** has file name extension, the OSS URL of the transcoded media file is the same as **URI**. If multiple output files are generated, they may overwrite each other.
   * - If **URI** does not have file name extension, the OSS URL of the transcoded media file is determined by the **URI**, **Container**, and **Segment** parameters. For example, if **URI** is `oss://examplebucket/outputVideo`:
   *    - If **Container** is `mp4` and **Segment** is empty, the OSS URL of the generated media file is `oss://examplebucket/outputVideo.mp4`.
   *    - If **Container** is `ts` and **Format** in **Segment** is `hls`, an m3u8 file with the OSS URL `oss://examplebucket/outputVideo.m3u8` and multiple ts files with the `oss://examplebucket/outputVideo` prefix are generated.
   * 
   * @example
   * oss://test-bucket/test-target-object.mp4
   */
  URI?: string;
  /**
   * @remarks
   * The video processing parameter settings.
   * >Notice: If Video is empty, the first video stream (if any) is directly copied to the output file.
   * </notice>
   */
  video?: TargetVideo;
  static names(): { [key: string]: string } {
    return {
      attachedPicture: 'AttachedPicture',
      audio: 'Audio',
      container: 'Container',
      data: 'Data',
      image: 'Image',
      segment: 'Segment',
      speed: 'Speed',
      stripMetadata: 'StripMetadata',
      subtitle: 'Subtitle',
      URI: 'URI',
      video: 'Video',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attachedPicture: CreateMediaConvertTaskRequestTargetsAttachedPicture,
      audio: TargetAudio,
      container: 'string',
      data: CreateMediaConvertTaskRequestTargetsData,
      image: TargetImage,
      segment: CreateMediaConvertTaskRequestTargetsSegment,
      speed: 'number',
      stripMetadata: 'boolean',
      subtitle: TargetSubtitle,
      URI: 'string',
      video: TargetVideo,
    };
  }

  validate() {
    if(this.attachedPicture && typeof (this.attachedPicture as any).validate === 'function') {
      (this.attachedPicture as any).validate();
    }
    if(this.audio && typeof (this.audio as any).validate === 'function') {
      (this.audio as any).validate();
    }
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    if(this.image && typeof (this.image as any).validate === 'function') {
      (this.image as any).validate();
    }
    if(this.segment && typeof (this.segment as any).validate === 'function') {
      (this.segment as any).validate();
    }
    if(this.subtitle && typeof (this.subtitle as any).validate === 'function') {
      (this.subtitle as any).validate();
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

export class CreateMediaConvertTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The index of the primary media file in the concatenation list during media concatenation. The primary media file provides the default transcoding parameters such as resolution and frame rate in Video and Audio. Default value: 0, which aligns with the first media file in the concatenation list.
   * 
   * @example
   * 0
   */
  alignmentIndex?: number;
  /**
   * @remarks
   * **Leave this parameter empty unless otherwise required.**
   * 
   * The chained authorization configurations. For more information, see [Use chained authorization to access resources of other entities](https://help.aliyun.com/document_detail/465340.html).
   */
  credentialConfig?: CredentialConfig;
  /**
   * @remarks
   * The message notification configurations. For more information, click Notification. For the format of asynchronous notification messages, see [Asynchronous notification message format](https://help.aliyun.com/document_detail/2743997.html).
   */
  notification?: Notification;
  /**
   * @remarks
   * The name of the project. For more information about how to obtain the project name, see [Create a project](https://help.aliyun.com/document_detail/478153.html).
   * 
   * This parameter is required.
   * 
   * @example
   * test-project
   */
  projectName?: string;
  /**
   * @remarks
   * The list of media files. If the list contains more than one element, the concatenation feature is enabled. The concatenation order is the same as the order of the input video file URIs.
   * 
   * This parameter is required.
   */
  sources?: CreateMediaConvertTaskRequestSources[];
  /**
   * @remarks
   * The custom tags used to search and filter asynchronous tasks.
   * 
   * @example
   * {"test":"val1"}
   */
  tags?: { [key: string]: any };
  /**
   * @remarks
   * The list of media packaging tasks. Input media files are converted and packaged into HLS outputs. Each TargetGroup corresponds to an HLS Master Playlist. Multiple tasks can be configured.
   */
  targetGroups?: CreateMediaConvertTaskRequestTargetGroups[];
  /**
   * @remarks
   * The list of media processing tasks. Multiple tasks can be configured.
   */
  targets?: CreateMediaConvertTaskRequestTargets[];
  /**
   * @remarks
   * The custom user information. This information is returned in asynchronous message notifications to help you associate and process message notifications in your system. Maximum length: 2048 bytes.
   * 
   * @example
   * {"ID": "testuid","Name": "test-user","Avatar": "http://test.com/testuid"}
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      alignmentIndex: 'AlignmentIndex',
      credentialConfig: 'CredentialConfig',
      notification: 'Notification',
      projectName: 'ProjectName',
      sources: 'Sources',
      tags: 'Tags',
      targetGroups: 'TargetGroups',
      targets: 'Targets',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alignmentIndex: 'number',
      credentialConfig: CredentialConfig,
      notification: Notification,
      projectName: 'string',
      sources: { 'type': 'array', 'itemType': CreateMediaConvertTaskRequestSources },
      tags: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      targetGroups: { 'type': 'array', 'itemType': CreateMediaConvertTaskRequestTargetGroups },
      targets: { 'type': 'array', 'itemType': CreateMediaConvertTaskRequestTargets },
      userData: 'string',
    };
  }

  validate() {
    if(this.credentialConfig && typeof (this.credentialConfig as any).validate === 'function') {
      (this.credentialConfig as any).validate();
    }
    if(this.notification && typeof (this.notification as any).validate === 'function') {
      (this.notification as any).validate();
    }
    if(Array.isArray(this.sources)) {
      $dara.Model.validateArray(this.sources);
    }
    if(this.tags) {
      $dara.Model.validateMap(this.tags);
    }
    if(Array.isArray(this.targetGroups)) {
      $dara.Model.validateArray(this.targetGroups);
    }
    if(Array.isArray(this.targets)) {
      $dara.Model.validateArray(this.targets);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

