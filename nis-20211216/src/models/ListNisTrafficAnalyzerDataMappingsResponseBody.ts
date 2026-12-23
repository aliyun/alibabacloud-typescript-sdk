// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListNisTrafficAnalyzerDataMappingsResponseBodyMappings extends $dara.Model {
  /**
   * @example
   * 2026-11-02 15:56:53
   */
  creationTime?: string;
  /**
   * @example
   * fl-bp1example****
   */
  dataSourceId?: string;
  /**
   * @example
   * 190681413861****
   */
  dataSourceOwnerId?: string;
  /**
   * @example
   * cn-hangzhou
   */
  dataSourceRegionId?: string;
  /**
   * @example
   * VpcFlowlog
   */
  dataSourceType?: string;
  /**
   * @example
   * dm-1234567890abcdef****
   */
  mappingId?: string;
  /**
   * @example
   * vpc-flowlog-main
   */
  mappingName?: string;
  /**
   * @example
   * Added
   */
  status?: string;
  /**
   * @example
   * nta-e821ed6cdb504a4e****
   */
  trafficAnalyzerId?: string;
  static names(): { [key: string]: string } {
    return {
      creationTime: 'CreationTime',
      dataSourceId: 'DataSourceId',
      dataSourceOwnerId: 'DataSourceOwnerId',
      dataSourceRegionId: 'DataSourceRegionId',
      dataSourceType: 'DataSourceType',
      mappingId: 'MappingId',
      mappingName: 'MappingName',
      status: 'Status',
      trafficAnalyzerId: 'TrafficAnalyzerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      creationTime: 'string',
      dataSourceId: 'string',
      dataSourceOwnerId: 'string',
      dataSourceRegionId: 'string',
      dataSourceType: 'string',
      mappingId: 'string',
      mappingName: 'string',
      status: 'string',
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

export class ListNisTrafficAnalyzerDataMappingsResponseBody extends $dara.Model {
  mappings?: ListNisTrafficAnalyzerDataMappingsResponseBodyMappings[];
  /**
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @example
   * 2A07PfBPlzmmNi/75Qca****
   */
  nextToken?: string;
  /**
   * @example
   * 11111111-2222-3333-4444-555555555555
   */
  requestId?: string;
  /**
   * @example
   * 0
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      mappings: 'Mappings',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mappings: { 'type': 'array', 'itemType': ListNisTrafficAnalyzerDataMappingsResponseBodyMappings },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.mappings)) {
      $dara.Model.validateArray(this.mappings);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

