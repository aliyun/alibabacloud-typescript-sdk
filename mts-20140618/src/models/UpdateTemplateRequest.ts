// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The audio stream configuration. It is a JSON object. For more information, see [Audio details](https://help.aliyun.com/document_detail/29253.html).
   * 
   * @example
   * {"Codec":"aac","Samplerate":"44100","Bitrate":"500","Channels":"2"}
   */
  audio?: string;
  /**
   * @remarks
   * The container format. It is a JSON object. Default value: **mp4**.
   * 
   * - Video transcoding supports FLV, MP4, HLS (M3U8+TS), and MPEG-DASH (MPD+fMP4).
   * 
   * - Audio transcoding supports MP3, MP4, OGG, FLAC, and M4A.
   * 
   * - Image formats support GIF and WebP.
   * 
   * For more information, see [Container details](https://help.aliyun.com/document_detail/29253.html).
   * 
   * @example
   * {"Format":"mp4"}
   */
  container?: string;
  /**
   * @remarks
   * The muxing configuration. It is a JSON object. For more information, see [MuxConfig details](https://help.aliyun.com/document_detail/29253.html).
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
   * MPS-example
   */
  name?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The ID of the template. You can obtain the ID from the response parameters of [Create a custom transcoding template](https://help.aliyun.com/document_detail/213306.html).
   * 
   * This parameter is required.
   * 
   * @example
   * 16f01ad6175e4230ac42bb5182cd****
   */
  templateId?: string;
  /**
   * @remarks
   * The general transcoding configuration. It is a JSON object. For more information, see [TransConfig](https://help.aliyun.com/document_detail/29253.html).
   * 
   * @example
   * {"TransMode":"onepass"}
   */
  transConfig?: string;
  /**
   * @remarks
   * The video stream configuration. It is a JSON object. For more information, see [Video details](https://help.aliyun.com/document_detail/29253.html).
   * 
   * @example
   * {"Codec":"H.264","Profile":"high","Bitrate":"500","Crf":"15","Width":"256","Height":"800","Fps":"25","Gop":"10"}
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
      templateId: 'TemplateId',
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
      templateId: 'string',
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

