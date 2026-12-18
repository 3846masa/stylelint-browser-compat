/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.timeline-trigger-activation-range-end'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          timeline-trigger-activation-range-end: normal;
        }
      `,
      line: 2,
      column: 42,
      endLine: 2,
      endColumn: 48,
      message: messages.rejected(
        'properties.timeline-trigger-activation-range-end.normal',
        '"normal" value specified as timeline-trigger-activation-range-end',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/timeline-trigger-activation-range-end',
      ),
    },
  ],
});
