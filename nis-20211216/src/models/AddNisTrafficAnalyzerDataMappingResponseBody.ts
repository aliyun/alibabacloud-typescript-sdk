// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddNisTrafficAnalyzerDataMappingResponseBody extends $dara.Model {
  /**
   * @remarks
   * 新建的数据源映射 ID。后续修改或移除映射时使用。
   * 
   * @example
   * dm-1234567890abcdef****
   */
  mappingId?: string;
  /**
   * @remarks
   * 数据源映射的名称。
   * 
   * @example
   * vpc-flowlog-main
   */
  mappingName?: string;
  /**
   * @remarks
   * 本次请求的 ID，用于定位调用问题。
   * 
   * @example
   * 11111111-2222-3333-4444-555555555555
   */
  requestId?: string;
  /**
   * @remarks
   * 该映射关联的流量分析器 ID。
   * 
   * @example
   * nta-e821ed6cdb504a4e****
   */
  trafficAnalyzerId?: string;
  static names(): { [key: string]: string } {
    return {
      mappingId: 'MappingId',
      mappingName: 'MappingName',
      requestId: 'RequestId',
      trafficAnalyzerId: 'TrafficAnalyzerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mappingId: 'string',
      mappingName: 'string',
      requestId: 'string',
      trafficAnalyzerId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

