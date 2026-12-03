// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDDosEventAttackTypeResponseBodyAttackTypes extends $dara.Model {
  /**
   * @remarks
   * The attack type. Valid values:
   * 
   * - **QOTD-Reflect-Flood**: QOTD reflection attack
   * - **CharGEN-Reflect-Flood**: CharGEN reflection attack
   * - **DNS-Reflect-Flood**: DNS reflection attack
   * - **TFTP-Reflect-Flood**: TFTP reflection attack
   * - **Portmap-Reflect-Flood**: Portmap reflection attack
   * - **NTP-Reflect-Flood**: NTP reflection attack
   * - **NetBIOS-Reflect-Flood**: NetBIOS reflection attack
   * - **SNMPv2-Reflect-Flood**: SNMPv2 reflection attack
   * - **CLDAP-Reflect-Flood**: CLDAP reflection attack
   * - **Ripv1-Reflect-Flood**: Ripv1 reflection attack
   * - **OpenVPN-Reflect-Flood**: OpenVPN reflection attack
   * - **SSDP-Reflect-Flood**: SSDP reflection attack
   * - **NetAssistant-Reflect-Flood**: NetAssistant reflection attack
   * - **WSDiscovery-Reflect-Flood**: WSDiscovery reflection attack
   * - **Kad-Reflect-Flood**: Kad reflection attack
   * - **mDNS-Reflect-Flood**: mDNS reflection attack
   * - **10001-Reflect-Flood**: 10001 reflection attack
   * - **Memcached-Reflect-Flood**: Memcached reflection attack
   * - **QNP-Reflect-Flood**: QNP reflection attack
   * - **DVR-Reflect-Flood**: DVR reflection attack
   * - **CoAP-Reflect-Flood**: CoAP reflection attack
   * - **ADDP-Reflect-Flood**: ADDP reflection attack
   * - **Tcp-Syn**: TCP SYN flood attacks
   * - **Tcp-Fin**: TCP FIN flood attack
   * - **Tcp-Ack**: TCP ACK Flood attacks
   * - **Tcp-Rst**: TCP RST flood attack
   * - **Tcp-Pushack**: TCP PSH+ACK flood attack
   * - **Tcp-Synack**: TCP SYN+ACK flood attack
   * - **Udp-None**: UDP attack
   * - **Udp-Ssh**: UDP SSH protocol attack
   * - **Udp-Dns**: UDP DNS protocol attack
   * - **Udp-Http**: UDP HTTP protocol attack
   * - **Udp-Https**: UDP HTTPS protocol attack
   * - **Udp-Ntp**: UDP NTP protocol attack
   * - **Udp-Ldap**: UDP LDAP protocol attack
   * - **Udp-Ssdp**: UDP SSDP protocol attack
   * - **Udp-Memcached**: Memcache UDP reflection amplification attack
   * - **Tcp-Other**: TCP other type attack
   * - **Icmp**: ICMP flood attack
   * - **Igmp**: IGMP flood attack
   * - **Ipv6**: IPv6 attack
   * 
   * @example
   * Tcp-Syn
   */
  attackType?: string;
  /**
   * @remarks
   * The number of request packets of the attack type.
   * 
   * @example
   * 145902
   */
  inPkts?: number;
  static names(): { [key: string]: string } {
    return {
      attackType: 'AttackType',
      inPkts: 'InPkts',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attackType: 'string',
      inPkts: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDDosEventAttackTypeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The attack type information.
   */
  attackTypes?: DescribeDDosEventAttackTypeResponseBodyAttackTypes[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 6F644A6E-40E7-483F-9DBB-CC27E16BB555
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      attackTypes: 'AttackTypes',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attackTypes: { 'type': 'array', 'itemType': DescribeDDosEventAttackTypeResponseBodyAttackTypes },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.attackTypes)) {
      $dara.Model.validateArray(this.attackTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

