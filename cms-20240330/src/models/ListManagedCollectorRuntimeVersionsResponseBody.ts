// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListManagedCollectorRuntimeVersionsResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The open-source version number of the Collector. The available values are returned by the ListManagedCollectorRuntimeVersions operation in the current region. When you switch versions, you must also submit a complete configYaml that matches the target version.
   * 
   * @example
   * 0.165.0
   */
  collectorVersion?: string;
  /**
   * @remarks
   * The list of component names supported by the current Collector version.
   * 
   * @example
   * ["otlp"]
   */
  components?: string[];
  /**
   * @remarks
   * The initial native YAML example for this version. Before you create an instance, adjust the example based on the actual receiving protocol and data processing requirements, and submit it as configYaml.
   * 
   * @example
   * receivers:\n  otlp:\n    protocols:\n      grpc: {}\n      http: {}\nprocessors:\n  batch: {}\nservice:\n  pipelines:\n    traces:\n      receivers: [otlp]\n      processors: [batch]\n      exporters: [otlp_grpc/arms]\n
   */
  exampleYaml?: string;
  /**
   * @remarks
   * Specifies whether the Collector version is recommended in the current region. A value of true indicates that the version is recommended. A value of false indicates that the version is available but not recommended.
   * 
   * @example
   * true
   */
  recommended?: boolean;
  static names(): { [key: string]: string } {
    return {
      collectorVersion: 'collectorVersion',
      components: 'components',
      exampleYaml: 'exampleYaml',
      recommended: 'recommended',
    };
  }

  static types(): { [key: string]: any } {
    return {
      collectorVersion: 'string',
      components: { 'type': 'array', 'itemType': 'string' },
      exampleYaml: 'string',
      recommended: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.components)) {
      $dara.Model.validateArray(this.components);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListManagedCollectorRuntimeVersionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The query results on the current page. To query the next page, use the nextToken value returned in the response.
   */
  items?: ListManagedCollectorRuntimeVersionsResponseBodyItems[];
  /**
   * @remarks
   * The actual page size used. If this parameter is omitted or set to 0, the default value 20 is used. The maximum value is 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token for the next page. An empty value indicates that no more pages are available.
   * 
   * @example
   * MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDowLjE2NS4w
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique identifier of the request. You can use this ID to locate the request on the server and troubleshoot issues.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3C83E
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      items: 'items',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': ListManagedCollectorRuntimeVersionsResponseBodyItems },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

