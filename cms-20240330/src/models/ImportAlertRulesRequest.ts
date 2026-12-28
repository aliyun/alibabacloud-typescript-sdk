// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ImportAlertRulesRequest extends $dara.Model {
  /**
   * @remarks
   * The text of the alert rules to be imported. When format is set to json, pass the JSON array text of rules in the CloudMonitor 2.0 export format. When format is set to prometheusYaml, pass the PrometheusRule YAML text to import the alert rules within it.
   * 
   * @example
   * metadata:
   *   name: test-rule-set
   * spec:
   *   groups:
   *     - name: node-alerts
   *       interval: 2m
   *       rules:
   *         - alert: HighCpuUsage
   *           expr: node_cpu_usage > 90
   *           for: 5m
   *           labels:
   *             severity: critical
   */
  body?: string;
  /**
   * @remarks
   * The format of the import rules text. json indicates a CloudMonitor 2.0 rule JSON array, and prometheusYaml indicates PrometheusRule YAML. Default value: json.
   * 
   * @example
   * prometheusYaml
   */
  format?: string;
  /**
   * @remarks
   * The processing method for alert rules with the same name in the destination workspace. The default value append creates new rules and allows duplicate names. When sync is used, a new rule is created if no rule with the same name exists. If only one rule with the same name exists, it is overwritten and the original notification configuration is retained. If multiple rules with the same name exist, the import is skipped and a prompt is returned.
   * 
   * @example
   * append
   */
  importMode?: string;
  /**
   * @remarks
   * The common configuration JSON text used only when format is set to prometheusYaml. All imported rules share this configuration. datasource specifies the Prometheus data source, where type is PROMETHEUS_DS and instanceId is the instance ID. bizSource specifies the business source of the rules.
   * 
   * @example
   * {"datasource":{"type":"PROMETHEUS_DS","instanceId":"prom-demo","regionId":"cn-hangzhou"},"bizSource":"managed_service_for_prometheus"}
   */
  ruleConfig?: string;
  /**
   * @remarks
   * The identifier of the destination workspace. If omitted, the default workspace of the current account in the requested region is used.
   * 
   * @example
   * default-cms-1234567890123456-cn-hangzhou
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      format: 'format',
      importMode: 'importMode',
      ruleConfig: 'ruleConfig',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
      format: 'string',
      importMode: 'string',
      ruleConfig: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

