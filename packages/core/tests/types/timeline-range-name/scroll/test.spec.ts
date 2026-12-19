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
        features: ['types.timeline-range-name'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { animation-range: scroll 0%; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 22,
      message: messages.rejected(
        'properties.animation-range',
        '"animation-range" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-range',
      ),
    },
    {
      code: stripIndent`
        #id { animation-range: scroll 0%; }
      `,
      line: 1,
      column: 24,
      endLine: 1,
      endColumn: 30,
      message: messages.rejected(
        'types.timeline-range-name.scroll',
        '"scroll" timeline range',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/timeline-range-name#scroll',
      ),
    },
  ],
});
