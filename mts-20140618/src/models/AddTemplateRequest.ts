// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The audio stream configurations. The value is a JSON object. For more information, see [Audio details](https://help.aliyun.com/document_detail/29253.html).
   * 
   * > If you do not configure the Audio parameter, the transcoded output does not include the audio stream. To retain the audio stream, you must configure this parameter.
   * 
   * @example
   * {"Codec":"H.264","Samplerate":"44100","Bitrate":"500","Channels":"2"}
   */
  audio?: string;
  /**
   * @remarks
   * The container. The value is a JSON object that contains the Format parameter, which specifies the container format. If you do not configure the Container parameter, the default output format is MP4. To use other formats, you must configure this parameter. For more information, see [Container details](https://help.aliyun.com/document_detail/29253.html).
   * 
   * - Default value: MP4.
   * 
   * - Video transcoding supports FLV, MP4, HLS (M3U8+TS), and MPEG-DASH (MPD+fMP4).
   * 
   * > If the container format is FLV, the video codec cannot be set to H.265.
   * 
   * - Audio transcoding supports MP3, MP4, OGG, FLAC, and M4A.
   * 
   * - Images support GIF and WebP.
   * 
   * > If the container format is GIF, the video codec can only be set to GIF. If the container format is WebP, the video codec can only be set to WebP.
   * 
   * @example
   * {"Format":"mp4"}
   */
  container?: string;
  /**
   * @remarks
   * The segment configurations. The value is a JSON object. For more information, see [MuxConfig details](https://help.aliyun.com/document_detail/29253.html). If you do not configure the MuxConfig parameter, the transcoded output is not segmented. To segment the output, you must configure this parameter.
   * 
   * @example
   * {"Segment":{"Duration":"10"}}
   */
  muxConfig?: string;
  /**
   * @remarks
   * The name of the template. The maximum length is 128 bytes.
   * 
   * This parameter is required.
   * 
   * @example
   * mps-example
   */
  name?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The general transcoding configurations. The value is a JSON object. For more information, see [TransConfig details](https://help.aliyun.com/document_detail/29253.html). If you do not configure the TransConfig parameter, all transcoding configurations use default values. If the default values do not meet your transcoding requirements, you must configure this parameter as needed.
   * 
   * @example
   * {"TransMode":"onepass"}
   */
  transConfig?: string;
  /**
   * @remarks
   * The video stream configurations. The value is a JSON object. For more information, see [Video details](https://help.aliyun.com/document_detail/29253.html).
   * 
   * > If you do not configure the Video parameter, the transcoded output does not include the video stream. To retain the video stream, you must configure this parameter.
   * 
   * @example
   * {"Codec":"H.264","Profile":"high","Bitrate":"500","Crf":"15","Width":"256","Height":"800","Fps":"25","Gop":"10s"}
   */
  video?: string;
  static names(): { [key: string]: string } {
    return {
      audio: 'Audio',
      container: 'Container',
      muxConfig: 'MuxConfig',
      name: 'Name',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      transConfig: 'TransConfig',
      video: 'Video',
    };
  }

  static types(): { [key: string]: any } {
    return {
      audio: 'string',
      container: 'string',
      muxConfig: 'string',
      name: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      transConfig: 'string',
      video: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

