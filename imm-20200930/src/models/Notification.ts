// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { MNS } from "./Mns";
import { RocketMQ } from "./RocketMq";


export class Notification extends $dara.Model {
  /**
   * @remarks
   * Uses an OSS file to receive task notifications. After you provide the file URL, detailed task execution information is written to the file in JSON format. In most cases, you only need to receive message notifications through [EventBridge](https://help.aliyun.com/document_detail/161886.html), [MNS](https://help.aliyun.com/document_detail/27412.html), or [RocketMQ](https://help.aliyun.com/document_detail/29530.html). However, if the task execution information is large, such as in compressed file preview or decompression tasks, you can provide this file URL to obtain the specific task execution results.
   * 
   * The OSS URL format is oss://${Bucket}/${Object}. `${Bucket}` is the name of the OSS bucket that resides in the same region as the current project. `${Object}` is the full path of the file, including the file name extension.
   * 
   * 
   * >Notice: This file is not used as a message notification method. It serves only as a container for receiving detailed task execution information. Task status information is sent through message notifications. This file contains only the detailed task execution information.
   * 
   * @example
   * oss://test-bucket/test-object.json
   */
  extendedMessageURI?: string;
  /**
   * @remarks
   * The MNS notification parameter object.
   */
  MNS?: MNS;
  /**
   * @remarks
   * The RocketMQ notification parameter object.
   */
  rocketMQ?: RocketMQ;
  static names(): { [key: string]: string } {
    return {
      extendedMessageURI: 'ExtendedMessageURI',
      MNS: 'MNS',
      rocketMQ: 'RocketMQ',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extendedMessageURI: 'string',
      MNS: MNS,
      rocketMQ: RocketMQ,
    };
  }

  validate() {
    if(this.MNS && typeof (this.MNS as any).validate === 'function') {
      (this.MNS as any).validate();
    }
    if(this.rocketMQ && typeof (this.rocketMQ as any).validate === 'function') {
      (this.rocketMQ as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

