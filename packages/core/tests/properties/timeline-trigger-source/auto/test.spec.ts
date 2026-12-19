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
        features: ['properties.timeline-trigger-source'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          timeline-trigger-source: auto;
        }
      `,
      line: 2,
      column: 28,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.timeline-trigger-source.auto',
        '"auto" value specified as timeline-trigger-source',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/timeline-trigger-source',
      ),
    },
  ],
});
