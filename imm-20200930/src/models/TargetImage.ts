// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TargetImageAnimations extends $dara.Model {
  /**
   * @remarks
   * The format of the output animated image. Valid values:
   * 
   * - gif
   * - webp
   * 
   * This parameter is required.
   * 
   * @example
   * gif
   */
  format?: string;
  /**
   * @remarks
   * The frame rate of the animated image. You can use this parameter together with the Interval parameter to speed up or slow down the animated image.
   * 
   * @example
   * 25
   */
  frameRate?: number;
  /**
   * @remarks
   * The height of the animated image. By default, the original height is retained. The meaning varies based on whether the value is an integer or a decimal:
   * 
   * 
   * - Integer: the pixel value, in pixels (px). Valid values: [1,4096].
   * - Decimal: the ratio relative to the height of the output image resolution. Valid values: (0,1).
   * 
   * @example
   * 960
   */
  height?: number;
  /**
   * @remarks
   * The frame extraction interval, in seconds.
   * 
   * @example
   * 0.5
   */
  interval?: number;
  /**
   * @remarks
   * The number of frames to extract. A value of 0 indicates that frames are extracted until the end of the video. Default value: 0.
   * 
   * @example
   * 100
   */
  number?: number;
  /**
   * @remarks
   * The scaling mode. Valid values:
   * 
   * - stretch (default): stretches the image to fill the area.
   * 
   * - crop: scales and crops the image.
   * 
   * - fill: scales the image and retains black borders.
   * 
   * - fit: scales the image without retaining black borders.
   * 
   * @example
   * crop
   */
  scaleType?: string;
  /**
   * @remarks
   * The start time for extracting frames for the animated image, in seconds. Default value: 0.
   * 
   * @example
   * 0
   */
  startTime?: number;
  /**
   * @remarks
   * The OSS URL where the animated image is saved.
   * 
   * The URL format is oss://bucket/object, where bucket is the name of the OSS bucket that resides in the same region as the current project, and object is the full path of the file including the file name extension.
   * 
   * This parameter is required.
   * 
   * @example
   * oss://test-bucket/animations
   */
  URI?: string;
  /**
   * @remarks
   * The width of the animated image. By default, the original width is retained. The meaning varies based on whether the value is an integer or a decimal:
   * 
   * - Integer: the pixel value, in pixels (px). Valid values: [1,4096].
   * - Decimal: the ratio relative to the width of the output image resolution. Valid values: (0,1).
   * 
   * @example
   * 1280
   */
  width?: number;
  static names(): { [key: string]: string } {
    return {
      format: 'Format',
      frameRate: 'FrameRate',
      height: 'Height',
      interval: 'Interval',
      number: 'Number',
      scaleType: 'ScaleType',
      startTime: 'StartTime',
      URI: 'URI',
      width: 'Width',
    };
  }

  static types(): { [key: string]: any } {
    return {
      format: 'string',
      frameRate: 'number',
      height: 'number',
      interval: 'number',
      number: 'number',
      scaleType: 'string',
      startTime: 'number',
      URI: 'string',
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

export class TargetImageSnapshots extends $dara.Model {
  /**
   * @remarks
   * The format of the snapshots. Valid values:
   * 
   * - jpg
   * 
   * - png
   * 
   * This parameter is required.
   * 
   * @example
   * jpg
   */
  format?: string;
  /**
   * @remarks
   * The height of the image. By default, the height of the source video is retained. The meaning varies based on whether the value is an integer or a decimal:
   * 
   * - Integer: the pixel value, in pixels (px). Valid values: [1,4096].
   * 
   * - Decimal: the ratio relative to the height of the output image resolution. Valid values: (0,1).
   * 
   * @example
   * 960
   */
  height?: number;
  /**
   * @remarks
   * The time interval for extracting video snapshots, in seconds.
   * 
   * @example
   * 0.5
   */
  interval?: number;
  /**
   * @remarks
   * The snapshot extraction mode for sprite sub-images. Valid values:
   * - interval (default): the fixed time interval mode. The snapshot interval is determined by the Interval parameter.
   * - keyframe: the keyframe mode. Only IDR frames in the source video are extracted. In this mode, the Interval parameter is invalid.
   * - average: the average mode. Snapshots are extracted at uniform time intervals based on the Number parameter. In this mode, the Interval parameter is invalid.
   * - dhash: the dhash mode. Based on the Number parameter, this mode extracts the top N frames whose content changes exceed the Threshold parameter on the basis of fixed time interval snapshot extraction.
   *     > If the Number parameter is set to 0, all frames whose content changes exceed the Threshold parameter are extracted.
   * 
   * @example
   * interval
   */
  mode?: string;
  /**
   * @remarks
   * The number of snapshots to extract. Default value: 0, which indicates that snapshots are extracted until the end of the video.
   * 
   * @example
   * 10
   */
  number?: number;
  /**
   * @remarks
   * The scaling mode. Valid values:
   * 
   * - stretch (default): stretches the image to fill the area.
   * 
   * - crop: scales and crops the image.
   * 
   * - fill: scales the image and retains black borders.
   * 
   * - fit: scales the image without retaining black borders.
   * 
   * @example
   * crop
   */
  scaleType?: string;
  /**
   * @remarks
   * The start time for extracting video snapshots, in seconds. Default value: 0, which indicates that the extraction starts from the beginning of the video.
   * 
   * @example
   * 0
   */
  startTime?: number;
  /**
   * @remarks
   * The snapshot extraction threshold. A larger value results in fewer extracted snapshots. Valid values: 0 to 100. Default value: 0.
   * > - This parameter is valid only when the dhash snapshot extraction mode is used.
   * > - The dhash mode is sensitive to the threshold. Set this parameter to 25 or less and adjust it based on the specific scenario.
   * 
   * @example
   * 0
   */
  threshold?: number;
  /**
   * @remarks
   * The OSS URL where the snapshots are saved.
   * 
   * The URL format is oss://bucket/object, where bucket is the name of the OSS bucket that resides in the same region as the current project, and object is the full path of the file including the file name extension.
   * 
   * This parameter is required.
   * 
   * @example
   * oss://test-bucket/snapshots
   */
  URI?: string;
  /**
   * @remarks
   * The width of the image. By default, the width of the source video is retained. The meaning varies based on whether the value is an integer or a decimal:
   * 
   * - Integer: the pixel value, in pixels (px). Valid values: [1,4096].
   * 
   * - Decimal: the ratio relative to the width of the output image resolution. Valid values: (0,1).
   * 
   * @example
   * 1280
   */
  width?: number;
  static names(): { [key: string]: string } {
    return {
      format: 'Format',
      height: 'Height',
      interval: 'Interval',
      mode: 'Mode',
      number: 'Number',
      scaleType: 'ScaleType',
      startTime: 'StartTime',
      threshold: 'Threshold',
      URI: 'URI',
      width: 'Width',
    };
  }

  static types(): { [key: string]: any } {
    return {
      format: 'string',
      height: 'number',
      interval: 'number',
      mode: 'string',
      number: 'number',
      scaleType: 'string',
      startTime: 'number',
      threshold: 'number',
      URI: 'string',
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

export class TargetImageSprites extends $dara.Model {
  /**
   * @remarks
   * The format of the sprite. Valid values:
   * 
   * - jpg
   * 
   * - png
   * 
   * This parameter is required.
   * 
   * @example
   * jpg
   */
  format?: string;
  /**
   * @remarks
   * The time interval for extracting video snapshots, in seconds.
   * 
   * @example
   * 1
   */
  interval?: number;
  /**
   * @remarks
   * The margin between the sub-images and the edge of the sprite. Default value: 2.
   * 
   * @example
   * 2
   */
  margin?: number;
  /**
   * @remarks
   * The snapshot extraction mode for sprite sub-images. Valid values:
   * - interval (default): the fixed time interval mode. The snapshot interval is determined by the Interval parameter.
   * - keyframe: the keyframe mode. Only IDR frames in the source video are extracted. In this mode, the Interval parameter is invalid.
   * - average: the average mode. Snapshots are extracted at uniform time intervals based on the Number parameter. In this mode, the Interval parameter is invalid.
   * - dhash: the dhash mode. Based on the Number parameter, this mode extracts the top N frames whose content changes exceed the Threshold parameter on the basis of fixed time interval snapshot extraction.
   *    > If the Number parameter is set to 0, all frames whose content changes exceed the Threshold parameter are extracted.
   * 
   * @example
   * interval
   */
  mode?: string;
  /**
   * @remarks
   * The number of sub-images. Default value: 0, which indicates that snapshots are extracted until the end of the video.
   * 
   * @example
   * 0
   */
  number?: number;
  /**
   * @remarks
   * The spacing between sub-images. Default value: 2.
   * 
   * @example
   * 2
   */
  pad?: number;
  /**
   * @remarks
   * The height of a single image. Default value: 1. The meaning varies based on whether the value is an integer or a decimal:
   * 
   * - Integer: the pixel value, in pixels (px). Valid values: (1,4096).
   * 
   * - Decimal: the ratio relative to the height of the output video resolution. Valid values: (0,1].
   * 
   * @example
   * 960
   */
  scaleHeight?: number;
  /**
   * @remarks
   * The scaling mode. Valid values:
   * 
   * - stretch (default): stretches the image to fill the area.
   * 
   * - crop: scales and crops the image.
   * 
   * - fill: scales the image and retains black borders.
   * 
   * - fit: scales the image without retaining black borders.
   * 
   * @example
   * crop
   */
  scaleType?: string;
  /**
   * @remarks
   * The width of a single image. Default value: 1. The meaning varies based on whether the value is an integer or a decimal:
   * 
   * - Integer: the pixel value, in pixels (px). Valid values: (1,4096).
   * 
   * - Decimal: the ratio relative to the width of the output video resolution. Valid values: (0,1].
   * 
   * @example
   * 1280
   */
  scaleWidth?: number;
  /**
   * @remarks
   * The start time for extracting video snapshots, in seconds. Default value: 0, which indicates that the extraction starts from the beginning of the video.
   * 
   * @example
   * 0
   */
  startTime?: number;
  /**
   * @remarks
   * The snapshot extraction threshold. A larger value results in fewer extracted snapshots. Valid values: 0 to 100. Default value: 0.
   * > - This parameter is valid only when the dhash snapshot extraction mode is used.
   * > - The dhash mode is sensitive to the threshold. Set this parameter to 25 or less and adjust it based on the specific scenario.
   * 
   * @example
   * 0
   */
  threshold?: number;
  /**
   * @remarks
   * The number of images contained in each column. Default value: 6.
   * 
   * @example
   * 6
   */
  tileHeight?: number;
  /**
   * @remarks
   * The number of images contained in each row. Default value: 6.
   * 
   * @example
   * 6
   */
  tileWidth?: number;
  /**
   * @remarks
   * The OSS URL where the sprite is saved.
   * 
   * The URL format is oss://bucket/object, where bucket is the name of the OSS bucket that resides in the same region as the current project, and object is the full path of the file including the file name extension.
   * 
   * This parameter is required.
   * 
   * @example
   * oss://test-bucket/sprites
   */
  URI?: string;
  static names(): { [key: string]: string } {
    return {
      format: 'Format',
      interval: 'Interval',
      margin: 'Margin',
      mode: 'Mode',
      number: 'Number',
      pad: 'Pad',
      scaleHeight: 'ScaleHeight',
      scaleType: 'ScaleType',
      scaleWidth: 'ScaleWidth',
      startTime: 'StartTime',
      threshold: 'Threshold',
      tileHeight: 'TileHeight',
      tileWidth: 'TileWidth',
      URI: 'URI',
    };
  }

  static types(): { [key: string]: any } {
    return {
      format: 'string',
      interval: 'number',
      margin: 'number',
      mode: 'string',
      number: 'number',
      pad: 'number',
      scaleHeight: 'number',
      scaleType: 'string',
      scaleWidth: 'number',
      startTime: 'number',
      threshold: 'number',
      tileHeight: 'number',
      tileWidth: 'number',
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

export class TargetImage extends $dara.Model {
  /**
   * @remarks
   * The list of animated image processing configurations.
   */
  animations?: TargetImageAnimations[];
  /**
   * @remarks
   * The list of snapshot processing configurations.
   */
  snapshots?: TargetImageSnapshots[];
  /**
   * @remarks
   * The sprite processing list.
   */
  sprites?: TargetImageSprites[];
  static names(): { [key: string]: string } {
    return {
      animations: 'Animations',
      snapshots: 'Snapshots',
      sprites: 'Sprites',
    };
  }

  static types(): { [key: string]: any } {
    return {
      animations: { 'type': 'array', 'itemType': TargetImageAnimations },
      snapshots: { 'type': 'array', 'itemType': TargetImageSnapshots },
      sprites: { 'type': 'array', 'itemType': TargetImageSprites },
    };
  }

  validate() {
    if(Array.isArray(this.animations)) {
      $dara.Model.validateArray(this.animations);
    }
    if(Array.isArray(this.snapshots)) {
      $dara.Model.validateArray(this.snapshots);
    }
    if(Array.isArray(this.sprites)) {
      $dara.Model.validateArray(this.sprites);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

