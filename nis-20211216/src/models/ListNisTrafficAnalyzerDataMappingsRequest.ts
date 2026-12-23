// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListNisTrafficAnalyzerDataMappingsRequest extends $dara.Model {
  /**
   * @example
   * fl-bp1example****
   */
  dataSourceId?: string;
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
      dataSourceId: 'DataSourceId',
      dataSourceRegionId: 'DataSourceRegionId',
      dataSourceType: 'DataSourceType',
      mappingId: 'MappingId',
      mappingName: 'MappingName',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      status: 'Status',
      trafficAnalyzerId: 'TrafficAnalyzerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSourceId: 'string',
      dataSourceRegionId: 'string',
      dataSourceType: 'string',
      mappingId: 'string',
      mappingName: 'string',
      maxResults: 'number',
      nextToken: 'string',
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

