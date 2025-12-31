/**
 * @file crontab grammar for tree-sitter
 * @author sitiyou <sitiyo@outlook.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: 'crontab',

  rules: {
    // The entry point: a crontab file is a list of lines
    source_file: $ => repeat(choice(
      $.cron_job,
      $.comment,
      $._blank_line
    )),

    comment: $ => seq('#', /.*/),

    _blank_line: $ => /\s*\n/,

    cron_job: $ => seq(
      field('minute', $.field),
      $._whitespace,
      field('hour', $.field),
      $._whitespace,
      field('day_of_month', $.field),
      $._whitespace,
      field('month', $.field),
      $._whitespace,
      field('day_of_week', $.field),
      $._whitespace,
      field('command', $.command),
      '\n'
    ),

    // A field can be a list (which covers ranges, steps, and singles)
    field: $ => seq(
      $._value,
      repeat(seq(',', $._value))
    ),

    _value: $ => choice(
      $.asterisk,
      $.range,
      $.number,
      $.step
    ),

    range: $ => seq($.number, '-', $.number),
    
    step: $ => seq(choice($.range, $.asterisk), '/', $.number),

    asterisk: $ => '*',
    
    number: $ => /\d+/,

    command: $ => /.*/,

    _whitespace: $ => /[ \t]+/
  }
});
