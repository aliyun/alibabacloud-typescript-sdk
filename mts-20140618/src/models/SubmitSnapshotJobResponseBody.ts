// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitSnapshotJobResponseBodySnapshotJobInput extends $dara.Model {
  /**
   * @remarks
   * The OSS bucket where the input file is stored.
   * 
   * @example
   * example
   */
  bucket?: string;
  /**
   * @remarks
   * The data center where the input OSS bucket resides (OSS location).
   * 
   * @example
   * example-location\"
   */
  location?: string;
  /**
   * @remarks
   * The input file (OSS object).
   * 
   * @example
   * example.flv
   */
  object?: string;
  /**
   * @remarks
   * The ARN of the specified role. Format: acs:ram::$accountID:role/$roleName.
   * 
   * @example
   * acs:ram::1:role/testrole
   */
  roleArn?: string;
  static names(): { [key: string]: string } {
    return {
      bucket: 'Bucket',
      location: 'Location',
      object: 'Object',
      roleArn: 'RoleArn',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucket: 'string',
      location: 'string',
      object: 'string',
      roleArn: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitSnapshotJobResponseBodySnapshotJobMNSMessageResult extends $dara.Model {
  /**
   * @remarks
   * The error code returned when the notification fails. This parameter is not returned if the notification is successful.
   * 
   * @example
   * InvalidParameter
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the notification fails. This parameter is not returned if the notification is successful.
   * 
   * @example
   * The resource operated InputFile is bad
   */
  errorMessage?: string;
  /**
   * @remarks
   * The message ID returned when the notification is successful. This parameter is not returned if the notification fails.
   * 
   * @example
   * 799454621135656C7F815F198A76****
   */
  messageId?: string;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      messageId: 'MessageId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
      messageId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitSnapshotJobResponseBodySnapshotJobSnapshotConfigOutputFile extends $dara.Model {
  /**
   * @remarks
   * The OSS bucket where the output file is stored.
   * 
   * @example
   * example
   */
  bucket?: string;
  /**
   * @remarks
   * The data center where the output OSS bucket resides (OSS location).
   * 
   * @example
   * example-location
   */
  location?: string;
  /**
   * @remarks
   * The output file (OSS object).
   * 
   * @example
   * test.png
   */
  object?: string;
  /**
   * @remarks
   * The ARN of the specified role. Format: acs:ram::$accountID:role/$roleName.
   * 
   * @example
   * acs:ram::1:role/testrole
   */
  roleArn?: string;
  static names(): { [key: string]: string } {
    return {
      bucket: 'Bucket',
      location: 'Location',
      object: 'Object',
      roleArn: 'RoleArn',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucket: 'string',
      location: 'string',
      object: 'string',
      roleArn: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitSnapshotJobResponseBodySnapshotJobSnapshotConfigTileOut extends $dara.Model {
  /**
   * @remarks
   * The height of a single image. Default value: the height of the snapshot output resolution.
   * 
   * @example
   * 100
   */
  cellHeight?: string;
  /**
   * @remarks
   * The step size for selecting a single image.
   * 
   * @example
   * 3
   */
  cellSelStep?: string;
  /**
   * @remarks
   * The width of a single image. Default value: the width of the snapshot output resolution.
   * 
   * @example
   * 100
   */
  cellWidth?: string;
  /**
   * @remarks
   * The background color.
   * - Default value: **black**.
   * - Valid values: **color keyword** and **random**.
   * 
   * > A color keyword supports three formats. For example, black can be specified as Black, black, or #000000.
   * 
   * @example
   * black
   */
  color?: string;
  /**
   * @remarks
   * The number of columns in the image sprite. Default value: **10**.
   * 
   * @example
   * 10
   */
  columns?: string;
  /**
   * @remarks
   * Specifies whether to retain the single images. Valid values:
   * 
   * - **true**: Retains the single images.
   * 
   * - **false**: Does not retain the single images.
   * 
   * - Default value: **true**.
   * 
   * @example
   * false
   */
  isKeepCellPic?: string;
  /**
   * @remarks
   * The number of rows in the image sprite. Default value: **10**.
   * 
   * @example
   * 10
   */
  lines?: string;
  /**
   * @remarks
   * The width of the outer frame.
   * 
   * - Default value: **0**.
   * 
   * - Unit: pixels.
   * 
   * @example
   * 5
   */
  margin?: string;
  /**
   * @remarks
   * The spacing between images.
   * 
   * - Default value: **0**.
   * 
   * - Unit: pixels.
   * 
   * @example
   * 0
   */
  padding?: string;
  static names(): { [key: string]: string } {
    return {
      cellHeight: 'CellHeight',
      cellSelStep: 'CellSelStep',
      cellWidth: 'CellWidth',
      color: 'Color',
      columns: 'Columns',
      isKeepCellPic: 'IsKeepCellPic',
      lines: 'Lines',
      margin: 'Margin',
      padding: 'Padding',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cellHeight: 'string',
      cellSelStep: 'string',
      cellWidth: 'string',
      color: 'string',
      columns: 'string',
      isKeepCellPic: 'string',
      lines: 'string',
      margin: 'string',
      padding: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitSnapshotJobResponseBodySnapshotJobSnapshotConfigTileOutputFile extends $dara.Model {
  /**
   * @remarks
   * The OSS bucket where the output file is stored.
   * 
   * @example
   * example
   */
  bucket?: string;
  /**
   * @remarks
   * The data center where the output OSS bucket resides (OSS location).
   * 
   * @example
   * example-location
   */
  location?: string;
  /**
   * @remarks
   * The output file (OSS object).
   * 
   * @example
   * example.png
   */
  object?: string;
  /**
   * @remarks
   * The ARN of the specified role. Format: acs:ram::$accountID:role/$roleName.
   * 
   * @example
   * acs:ram::1:role/testrole
   */
  roleArn?: string;
  static names(): { [key: string]: string } {
    return {
      bucket: 'Bucket',
      location: 'Location',
      object: 'Object',
      roleArn: 'RoleArn',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucket: 'string',
      location: 'string',
      object: 'string',
      roleArn: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitSnapshotJobResponseBodySnapshotJobSnapshotConfigTimeArray extends $dara.Model {
  timePointList?: number[];
  static names(): { [key: string]: string } {
    return {
      timePointList: 'TimePointList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      timePointList: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.timePointList)) {
      $dara.Model.validateArray(this.timePointList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitSnapshotJobResponseBodySnapshotJobSnapshotConfig extends $dara.Model {
  /**
   * @remarks
   * The snapshot type. Default value: **normal**. Valid values:
   * - **normal**: normal frame.
   * - **intra**: I-frame (keyframe).
   * 
   * > If the FrameType parameter Settings in the request parameter is I-frame (keyframe), only keyframes are captured. If the specified time point is not a keyframe, the nearest keyframe is captured. Under the same snapshot rules, capturing keyframes is faster than capturing normal frames.
   * 
   * @example
   * intra
   */
  frameType?: string;
  /**
   * @remarks
   * The height of the output snapshot image.
   * 
   * @example
   * 8
   */
  height?: string;
  /**
   * @remarks
   * The time interval between snapshots.
   * 
   * - If this parameter is specified, sequential snapshots are taken, and the value must be greater than 0.
   * - Unit: seconds.
   * - Default value: **10**.
   * 
   * @example
   * 20
   */
  interval?: string;
  /**
   * @remarks
   * The number of snapshots. If this parameter is specified, sequential snapshots are taken.
   * 
   * @example
   * 10
   */
  num?: string;
  /**
   * @remarks
   * The OSS configuration for the snapshot output.
   */
  outputFile?: SubmitSnapshotJobResponseBodySnapshotJobSnapshotConfigOutputFile;
  /**
   * @remarks
   * The image sprite configuration.
   */
  tileOut?: SubmitSnapshotJobResponseBodySnapshotJobSnapshotConfigTileOut;
  /**
   * @remarks
   * The OSS configuration for the output image sprite.
   */
  tileOutputFile?: SubmitSnapshotJobResponseBodySnapshotJobSnapshotConfigTileOutputFile;
  /**
   * @remarks
   * The start time of the snapshot. Unit: milliseconds.
   * 
   * @example
   * 5
   */
  time?: string;
  /**
   * @example
   * [10050, 50000, 110000, 1000500, 1100500]
   */
  timeArray?: SubmitSnapshotJobResponseBodySnapshotJobSnapshotConfigTimeArray;
  /**
   * @remarks
   * The width of the output snapshot image.
   * 
   * @example
   * 8
   */
  width?: string;
  static names(): { [key: string]: string } {
    return {
      frameType: 'FrameType',
      height: 'Height',
      interval: 'Interval',
      num: 'Num',
      outputFile: 'OutputFile',
      tileOut: 'TileOut',
      tileOutputFile: 'TileOutputFile',
      time: 'Time',
      timeArray: 'TimeArray',
      width: 'Width',
    };
  }

  static types(): { [key: string]: any } {
    return {
      frameType: 'string',
      height: 'string',
      interval: 'string',
      num: 'string',
      outputFile: SubmitSnapshotJobResponseBodySnapshotJobSnapshotConfigOutputFile,
      tileOut: SubmitSnapshotJobResponseBodySnapshotJobSnapshotConfigTileOut,
      tileOutputFile: SubmitSnapshotJobResponseBodySnapshotJobSnapshotConfigTileOutputFile,
      time: 'string',
      timeArray: SubmitSnapshotJobResponseBodySnapshotJobSnapshotConfigTimeArray,
      width: 'string',
    };
  }

  validate() {
    if(this.outputFile && typeof (this.outputFile as any).validate === 'function') {
      (this.outputFile as any).validate();
    }
    if(this.tileOut && typeof (this.tileOut as any).validate === 'function') {
      (this.tileOut as any).validate();
    }
    if(this.tileOutputFile && typeof (this.tileOutputFile as any).validate === 'function') {
      (this.tileOutputFile as any).validate();
    }
    if(this.timeArray && typeof (this.timeArray as any).validate === 'function') {
      (this.timeArray as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitSnapshotJobResponseBodySnapshotJob extends $dara.Model {
  /**
   * @remarks
   * The error code returned when the snapshot job fails. This parameter is not returned if the job is successful.
   * 
   * @example
   * ResourceContentBad
   */
  code?: string;
  /**
   * @remarks
   * The number of captured snapshots.
   * 
   * @example
   * 1
   */
  count?: string;
  /**
   * @remarks
   * The time when the job was created. The time is displayed in UTC and follows the ISO 8601 standard in the YYYY-MM-DDTHH:mm:ssZ format.
   * 
   * @example
   * 2021-05-19T03:11:48Z
   */
  creationTime?: string;
  /**
   * @remarks
   * The snapshot job ID.
   * 
   * @example
   * f4e3b9ba9f3840c39d6e288056f0****
   */
  id?: string;
  /**
   * @remarks
   * The job input.
   */
  input?: SubmitSnapshotJobResponseBodySnapshotJobInput;
  /**
   * @remarks
   * The result of the MNS notification for job completion.
   */
  MNSMessageResult?: SubmitSnapshotJobResponseBodySnapshotJobMNSMessageResult;
  /**
   * @remarks
   * The error message returned when the snapshot job fails. This parameter is not returned if the job is successful.
   * 
   * @example
   * The resource operated InputFile is bad
   */
  message?: string;
  /**
   * @remarks
   * The MPS queue ID.
   * 
   * @example
   * dd3dae411e704030b921e52698e5****
   */
  pipelineId?: string;
  /**
   * @remarks
   * The snapshot configuration.
   */
  snapshotConfig?: SubmitSnapshotJobResponseBodySnapshotJobSnapshotConfig;
  /**
   * @remarks
   * The snapshot status. Valid values:
   * - **Submitted**: The job is submitted.
   * - **Snapshoting**: The snapshot is being taken.
   * 
   * - **Success**: The snapshot job is successful.
   * 
   * - **Fail**: The snapshot job fails.
   * 
   * @example
   * Snapshoting
   */
  state?: string;
  /**
   * @remarks
   * The number of images in the image sprite.
   * 
   * @example
   * 5
   */
  tileCount?: string;
  /**
   * @remarks
   * The custom user data.
   * 
   * @example
   * testid-001
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      count: 'Count',
      creationTime: 'CreationTime',
      id: 'Id',
      input: 'Input',
      MNSMessageResult: 'MNSMessageResult',
      message: 'Message',
      pipelineId: 'PipelineId',
      snapshotConfig: 'SnapshotConfig',
      state: 'State',
      tileCount: 'TileCount',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      count: 'string',
      creationTime: 'string',
      id: 'string',
      input: SubmitSnapshotJobResponseBodySnapshotJobInput,
      MNSMessageResult: SubmitSnapshotJobResponseBodySnapshotJobMNSMessageResult,
      message: 'string',
      pipelineId: 'string',
      snapshotConfig: SubmitSnapshotJobResponseBodySnapshotJobSnapshotConfig,
      state: 'string',
      tileCount: 'string',
      userData: 'string',
    };
  }

  validate() {
    if(this.input && typeof (this.input as any).validate === 'function') {
      (this.input as any).validate();
    }
    if(this.MNSMessageResult && typeof (this.MNSMessageResult as any).validate === 'function') {
      (this.MNSMessageResult as any).validate();
    }
    if(this.snapshotConfig && typeof (this.snapshotConfig as any).validate === 'function') {
      (this.snapshotConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitSnapshotJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 19B6D8C5-A5DD-467A-B435-29D393C71E2D
   */
  requestId?: string;
  /**
   * @remarks
   * The snapshot job.
   */
  snapshotJob?: SubmitSnapshotJobResponseBodySnapshotJob;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      snapshotJob: 'SnapshotJob',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      snapshotJob: SubmitSnapshotJobResponseBodySnapshotJob,
    };
  }

  validate() {
    if(this.snapshotJob && typeof (this.snapshotJob as any).validate === 'function') {
      (this.snapshotJob as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

