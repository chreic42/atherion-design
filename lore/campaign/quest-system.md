# Quest Reference System

A shared convention for narrative design, development, debugging, multiplayer and playtests.

## Identifiers

| Reference | Format | Example |
| --- | --- | --- |
| Quest | Act.Questline.Quest | `1.C.2` |
| Objective | Act.Questline.Quest.Objective | `1.C.2.1` |
| Optional quest | Act.QuestlineX.Quest | `1.CX.1` |
| State reference | Identifier:State | `1.C.2:Active` |

Acts, quests and objectives use positive integer identifiers. Questlines use uppercase letters; an appended X marks an optional questline associated with the corresponding main questline.

Identifiers remain stable after assignment, even if names or execution order change. Dependencies are defined separately; identifiers do not enforce execution order.

## Quest states

| State | Meaning |
| --- | --- |
| Locked | Prerequisites are not yet met. |
| Available | The quest can be accepted. |
| Active | The quest has been accepted. |
| ReadyToComplete | All required objectives are fulfilled; final completion is pending. |
| Completed | The quest is fully completed. |

Failed and Abandoned are not part of the initial state model and may be added when gameplay requires them.

## Objectives

Objectives have independent progress and completion states. They do not necessarily execute sequentially. Exact objective state model and runtime implementation remain open.

## Examples

The following identifiers illustrate the convention; they do not assign final quest IDs.

| Reference | Meaning |
| --- | --- |
| `1.A.1:Active` | First Transfer Facility quest accepted. |
| `1.C.3:Completed` | Third Hannes quest completed. |
| `1.D.2:ReadyToComplete` | Medicinal fungi collected; quest completion pending. |
| `1.E.1.2:Completed` | Missing miner found. |
| `1.CX.1:Available` | Optional Lost Shipment quest available. |
| `1.F.1:Locked` | Transfer station quest not yet available. |

## Usage

Use these references consistently in campaign documentation, issue descriptions, test cases and debug reports. Player-facing UI continues to display normal quest names.

The Dev Menu may later display quest identifiers, names, states and objective progress to support playtests. This is a proposed use, not an implementation requirement.

See [campaign overview](README.md) and [Act I](act-1-mars.md).
