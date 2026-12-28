// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIntegrationPolicyCollectorJobTargetsResponseBodyJobs extends $dara.Model {
  /**
   * @remarks
   * The number of active targets.
   * 
   * @example
   * 8
   */
  activeTargetCount?: number;
  /**
   * @remarks
   * The number of down targets.
   * 
   * @example
   * 2
   */
  downTargetCount?: number;
  /**
   * @remarks
   * The number of dropped targets.
   * 
   * @example
   * 2
   */
  droppedTargetCount?: number;
  /**
   * @remarks
   * The job name.
   * 
   * @example
   * prometheus
   */
  jobName?: string;
  /**
   * @remarks
   * The duration of the last scrape.
   * 
   * @example
   * 0.12345678
   */
  lastScrapeDuration?: number;
  /**
   * @remarks
   * The number of time series collected in the last scrape.
   * 
   * @example
   * 960
   */
  lastScrapeSeries?: number;
  /**
   * @remarks
   * The time of the last scrape for the collection task.
   * 
   * @example
   * 2026-01-14T08:30:00.123456789Z
   */
  lastScrapeTime?: string;
  /**
   * @remarks
   * The number of targets whose collection state is unknown.
   * 
   * @example
   * 1
   */
  unknownTargetCount?: number;
  /**
   * @remarks
   * The number of targets whose collection state is up.
   * 
   * @example
   * 5
   */
  upTargetCount?: number;
  static names(): { [key: string]: string } {
    return {
      activeTargetCount: 'activeTargetCount',
      downTargetCount: 'downTargetCount',
      droppedTargetCount: 'droppedTargetCount',
      jobName: 'jobName',
      lastScrapeDuration: 'lastScrapeDuration',
      lastScrapeSeries: 'lastScrapeSeries',
      lastScrapeTime: 'lastScrapeTime',
      unknownTargetCount: 'unknownTargetCount',
      upTargetCount: 'upTargetCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      activeTargetCount: 'number',
      downTargetCount: 'number',
      droppedTargetCount: 'number',
      jobName: 'string',
      lastScrapeDuration: 'number',
      lastScrapeSeries: 'number',
      lastScrapeTime: 'string',
      unknownTargetCount: 'number',
      upTargetCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIntegrationPolicyCollectorJobTargetsResponseBodyTargets extends $dara.Model {
  /**
   * @remarks
   * The service discovery labels.
   * 
   * @example
   * {"__address__":"127.0.0.1:9090","job":"prometheus"}
   */
  discoveredLabels?: { [key: string]: string };
  /**
   * @remarks
   * The global metrics URL used to access the collection target.
   * 
   * @example
   * http://prometheus.example.com:9090/metrics
   */
  globalUrl?: string;
  /**
   * @remarks
   * The health status of the collection target.
   * 
   * @example
   * down
   */
  health?: string;
  /**
   * @remarks
   * The labels of the collection target after relabeling. The key is the label name and the value is the label content.
   * 
   * @example
   * {"instance":"127.0.0.1:9090","job":"prometheus"}
   */
  labels?: { [key: string]: string };
  /**
   * @remarks
   * The error message of the last scrape for the target.
   * 
   * @example
   * server returned HTTP status 503 Service Unavailable
   */
  lastError?: string;
  /**
   * @remarks
   * The time of the last scrape for the target.
   * 
   * @example
   * 2026-01-14T08:30:00.123456789Z
   */
  lastScrape?: string;
  /**
   * @remarks
   * The duration of the last metrics scrape for the target.
   * 
   * @example
   * 0.234567891
   */
  lastScrapeDuration?: number;
  /**
   * @remarks
   * The number of time series obtained in the last scrape for the target.
   * 
   * @example
   * 120
   */
  lastScrapeSeries?: number;
  /**
   * @remarks
   * The name of the scrape pool to which the collection target belongs.
   * 
   * @example
   * prometheus
   */
  scrapePool?: string;
  /**
   * @remarks
   * The URL used by the collector to read metrics from the target.
   * 
   * @example
   * http://127.0.0.1:9090/metrics
   */
  scrapeUrl?: string;
  /**
   * @remarks
   * The category of the collection target. A value of active indicates an active target, and a value of dropped indicates a dropped target.
   * 
   * @example
   * active
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      discoveredLabels: 'discoveredLabels',
      globalUrl: 'globalUrl',
      health: 'health',
      labels: 'labels',
      lastError: 'lastError',
      lastScrape: 'lastScrape',
      lastScrapeDuration: 'lastScrapeDuration',
      lastScrapeSeries: 'lastScrapeSeries',
      scrapePool: 'scrapePool',
      scrapeUrl: 'scrapeUrl',
      state: 'state',
    };
  }

  static types(): { [key: string]: any } {
    return {
      discoveredLabels: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      globalUrl: 'string',
      health: 'string',
      labels: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      lastError: 'string',
      lastScrape: 'string',
      lastScrapeDuration: 'number',
      lastScrapeSeries: 'number',
      scrapePool: 'string',
      scrapeUrl: 'string',
      state: 'string',
    };
  }

  validate() {
    if(this.discoveredLabels) {
      $dara.Model.validateMap(this.discoveredLabels);
    }
    if(this.labels) {
      $dara.Model.validateMap(this.labels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIntegrationPolicyCollectorJobTargetsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of collection tasks. This parameter is returned when jobName is not specified.
   */
  jobs?: ListIntegrationPolicyCollectorJobTargetsResponseBodyJobs[];
  /**
   * @remarks
   * The maximum number of entries returned on the current page.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token for the next page. To continue the query, pass this value as is to the nextToken request parameter.
   * 
   * @example
   * pagecursor0000000000000000000000000000000000000000000000000000000000000000000002
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 7F4AA9E1-62D0-4C21-8B0C-3A71D0028FC5
   */
  requestId?: string;
  /**
   * @remarks
   * The list of collection targets under the specified collection task. This parameter is returned when jobName is specified.
   */
  targets?: ListIntegrationPolicyCollectorJobTargetsResponseBodyTargets[];
  /**
   * @remarks
   * The total number of entries returned for the query.
   * 
   * @example
   * 24
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      jobs: 'jobs',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      targets: 'targets',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobs: { 'type': 'array', 'itemType': ListIntegrationPolicyCollectorJobTargetsResponseBodyJobs },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      targets: { 'type': 'array', 'itemType': ListIntegrationPolicyCollectorJobTargetsResponseBodyTargets },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.jobs)) {
      $dara.Model.validateArray(this.jobs);
    }
    if(Array.isArray(this.targets)) {
      $dara.Model.validateArray(this.targets);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

