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
        features: ['properties.ruby-position'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          ruby-position: over;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.ruby-position.over',
        '"over" value specified as ruby-position',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/ruby-position',
      ),
    },
  ],
});
