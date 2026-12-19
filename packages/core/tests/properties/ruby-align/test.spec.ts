/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          ruby-align: start;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 13,
      message: messages.rejected(
        'properties.ruby-align',
        '"ruby-align" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/ruby-align',
      ),
    },
    {
      code: stripIndent`
        #id {
          ruby-align: start;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.ruby-align.start',
        '"start" value specified as ruby-align',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/ruby-align',
      ),
    },
  ],
});
