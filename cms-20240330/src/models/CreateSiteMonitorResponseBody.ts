// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSiteMonitorResponseBodyTaskInfo extends $dara.Model {
  /**
   * @remarks
   * The ID of the site monitoring task created in this request.
   * 
   * @example
   * 249383d4-4e16-4c2b-85a7-5ab6d6cd70cb
   */
  taskId?: string;
  /**
   * @remarks
   * The name of the site monitoring task created in this request.
   * 
   * @example
   * homepage_probe
   */
  taskName?: string;
  static names(): { [key: string]: string } {
    return {
      taskId: 'taskId',
      taskName: 'taskName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      taskId: 'string',
      taskName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateSiteMonitorResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID of the API call.
   * 
   * @example
   * 41E1B836-28DF-4732-9F2C-5A68BD11C204
   */
  requestId?: string;
  /**
   * @remarks
   * The information about the site monitoring task created in this request, including the task ID and task name.
   */
  taskInfo?: CreateSiteMonitorResponseBodyTaskInfo;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      taskInfo: 'taskInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      taskInfo: CreateSiteMonitorResponseBodyTaskInfo,
    };
  }

  validate() {
    if(this.taskInfo && typeof (this.taskInfo as any).validate === 'function') {
      (this.taskInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

