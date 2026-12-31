// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ComparePipelineVersionsResponseBodyDataLeft extends $dara.Model {
  /**
   * @remarks
   * The normalized JSON object string of the basic information. pipelineName indicates the task name, directory indicates the folder, owner indicates the owner ID, mode indicates the configuration mode, settings indicates the runtime settings object, and enableArrow indicates whether Arrow is enabled. Unset keys may be omitted.
   * 
   * @example
   * {"directory":"/orders","enableArrow":false,"mode":"PIPELINE","owner":"12345","pipelineName":"orders_daily","settings":{"speed":{"concurrent":5}}}
   */
  basicInfo?: string;
  /**
   * @remarks
   * The normalized JSON string of the execution configuration or script. steps indicates the execution steps, and order.hops indicates the connections. Steps, connections, and exception handling relationships are sorted, while column mappings retain their original order. You can directly compare the left and right strings. Incremental updates in graph mode require reassembly according to the Steps and Hops of OAPipelineConfig.
   * 
   * @example
   * {"steps":[{"name":"read_orders","category":"reader","stepType":"mysql","parameter":{"table":"orders","column":["id"]}},{"name":"write_orders","category":"writer","stepType":"mysql","parameter":{"table":"orders_copy","column":["id"]}}],"order":{"hops":[{"from":"read_orders","to":"write_orders"}]}}
   */
  pipelineConfig?: string;
  /**
   * @remarks
   * The normalized JSON object string of the scheduling snapshot. Internal keys include scheduleIntervalType (cycle), cronExpression (scheduling time), and owner (owner ID). The value is {} when no scheduling configuration exists. You can directly compare the left and right strings. The snapshot may contain read-only fields. When updating, select only the keys to be modified that are supported by OAScheduleConfig.
   * 
   * @example
   * {"cronExpression":"0 0 1 * * ?"}
   */
  scheduleConfig?: string;
  /**
   * @remarks
   * The commit version number of this side. The current draft does not have a commit version number.
   * 
   * @example
   * 7
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      basicInfo: 'BasicInfo',
      pipelineConfig: 'PipelineConfig',
      scheduleConfig: 'ScheduleConfig',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      basicInfo: 'string',
      pipelineConfig: 'string',
      scheduleConfig: 'string',
      version: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ComparePipelineVersionsResponseBodyDataRight extends $dara.Model {
  /**
   * @remarks
   * The normalized JSON object string of the basic information. pipelineName indicates the task name, directory indicates the folder, owner indicates the owner ID, mode indicates the configuration mode, settings indicates the runtime settings object, and enableArrow indicates whether Arrow is enabled. Unset keys may be omitted.
   * 
   * @example
   * {"directory":"/orders","enableArrow":false,"mode":"PIPELINE","owner":"12345","pipelineName":"orders_daily","settings":{"speed":{"concurrent":5}}}
   */
  basicInfo?: string;
  /**
   * @remarks
   * The normalized JSON string of the execution configuration or script. steps indicates the execution steps, and order.hops indicates the connections. Steps, connections, and exception handling relationships are sorted, while column mappings retain their original order. You can directly compare the left and right strings. Incremental updates in graph mode require reassembly according to the Steps and Hops of OAPipelineConfig.
   * 
   * @example
   * {"steps":[{"name":"read_orders","category":"reader","stepType":"mysql","parameter":{"table":"orders","column":["id"]}},{"name":"write_orders","category":"writer","stepType":"mysql","parameter":{"table":"orders_copy","column":["id"]}}],"order":{"hops":[{"from":"read_orders","to":"write_orders"}]}}
   */
  pipelineConfig?: string;
  /**
   * @remarks
   * The normalized JSON object string of the scheduling snapshot. Internal keys include scheduleIntervalType (cycle), cronExpression (scheduling time), and owner (owner ID). The value is {} when no scheduling configuration exists. You can directly compare the left and right strings. The snapshot may contain read-only fields. When updating, select only the keys to be modified that are supported by OAScheduleConfig.
   * 
   * @example
   * {"cronExpression":"0 0 4 * * ?"}
   */
  scheduleConfig?: string;
  /**
   * @remarks
   * The right commit version number. If RightVersion is not specified, the latest submitted version is used for BASIC projects, and the latest published version is used for dual-environment projects.
   * 
   * @example
   * 8
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      basicInfo: 'BasicInfo',
      pipelineConfig: 'PipelineConfig',
      scheduleConfig: 'ScheduleConfig',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      basicInfo: 'string',
      pipelineConfig: 'string',
      scheduleConfig: 'string',
      version: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ComparePipelineVersionsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the basic information is consistent. A value of true indicates that the basic information is consistent. A value of false indicates that differences exist.
   * 
   * @example
   * true
   */
  basicInfoEqual?: boolean;
  /**
   * @remarks
   * The left snapshot.
   */
  left?: ComparePipelineVersionsResponseBodyDataLeft;
  /**
   * @remarks
   * Indicates whether the pipeline configuration is consistent. A value of true indicates that the pipeline configuration is consistent. A value of false indicates that differences exist.
   * 
   * @example
   * true
   */
  pipelineConfigEqual?: boolean;
  /**
   * @remarks
   * The right snapshot.
   */
  right?: ComparePipelineVersionsResponseBodyDataRight;
  /**
   * @remarks
   * Indicates whether the scheduling configuration is consistent. A value of true indicates that the scheduling configuration is consistent. A value of false indicates that differences exist.
   * 
   * @example
   * false
   */
  scheduleConfigEqual?: boolean;
  static names(): { [key: string]: string } {
    return {
      basicInfoEqual: 'BasicInfoEqual',
      left: 'Left',
      pipelineConfigEqual: 'PipelineConfigEqual',
      right: 'Right',
      scheduleConfigEqual: 'ScheduleConfigEqual',
    };
  }

  static types(): { [key: string]: any } {
    return {
      basicInfoEqual: 'boolean',
      left: ComparePipelineVersionsResponseBodyDataLeft,
      pipelineConfigEqual: 'boolean',
      right: ComparePipelineVersionsResponseBodyDataRight,
      scheduleConfigEqual: 'boolean',
    };
  }

  validate() {
    if(this.left && typeof (this.left as any).validate === 'function') {
      (this.left as any).validate();
    }
    if(this.right && typeof (this.right as any).validate === 'function') {
      (this.right as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ComparePipelineVersionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The backend response code.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The version snapshots and comparison results.
   */
  data?: ComparePipelineVersionsResponseBodyData;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * Invalid parameter
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 82E78D6B-AA8F-1FEF-8AA3-5C9DA2A79140
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ComparePipelineVersionsResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

